import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

interface GamificationStats {
  bonusXp: number;
  sprintsCompleted: number;
  pomodoroMinutes: number;
  flashcardsCompleted: number;
  lastSprintDate?: string;
  bestSprintScore?: number;
}

function getAuthUserId(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  const headerToken = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
  const cookieStore = cookies();
  const token = headerToken || cookieStore.get('token')?.value;
  if (!token || !process.env.JWT_SECRET) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as any;
    return decoded.userId || decoded.id || null;
  } catch {
    return null;
  }
}

async function getStudentStats(userId: string): Promise<GamificationStats> {
  const setting = await prisma.setting.findUnique({
    where: { key: `gamification_${userId}` },
  });
  if (!setting?.value) {
    return {
      bonusXp: 0,
      sprintsCompleted: 0,
      pomodoroMinutes: 0,
      flashcardsCompleted: 0,
    };
  }
  try {
    return JSON.parse(setting.value) as GamificationStats;
  } catch {
    return {
      bonusXp: 0,
      sprintsCompleted: 0,
      pomodoroMinutes: 0,
      flashcardsCompleted: 0,
    };
  }
}

export async function GET(request: Request) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch pool of inline questions with choices
    const allQuestions = await prisma.inlineQuestion.findMany({
      take: 40,
      include: {
        choices: true,
        lesson: {
          select: {
            titleAr: true,
            titleEn: true,
          },
        },
      },
    });

    // Shuffle and pick 5 questions
    const shuffled = [...allQuestions]
      .filter((q) => q.choices.length >= 2)
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);

    const stats = await getStudentStats(userId);

    // Build Top 10 Weekly Leaderboard from real students + gamification stats
    const [students, allGamificationSettings, progressCounts] = await Promise.all([
      prisma.user.findMany({
        where: { role: 'STUDENT' },
        select: { id: true, nameAr: true, nameEn: true, trackType: true },
        take: 100,
      }),
      prisma.setting.findMany({
        where: { key: { startsWith: 'gamification_' } },
      }),
      prisma.progress.groupBy({
        by: ['studentId'],
        _count: { _all: true },
      }),
    ]);

    const bonusMap = new Map<string, GamificationStats>();
    for (const s of allGamificationSettings) {
      const uid = s.key.replace('gamification_', '');
      try {
        bonusMap.set(uid, JSON.parse(s.value));
      } catch {}
    }

    const progressMap = new Map<string, number>();
    for (const p of progressCounts) {
      progressMap.set(p.studentId, p._count._all);
    }

    const leaderboard = students
      .map((st) => {
        const g = bonusMap.get(st.id);
        const completedLessons = progressMap.get(st.id) || 0;
        const xp = (g?.bonusXp || 0) + completedLessons * 25 + 30;
        return {
          id: st.id,
          nameAr: st.nameAr,
          nameEn: st.nameEn || st.nameAr,
          trackType: st.trackType || 'ACADEMIC',
          xp,
          sprintsCompleted: g?.sprintsCompleted || 0,
          isMe: st.id === userId,
        };
      })
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 10)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    return NextResponse.json({
      questions: shuffled,
      stats,
      leaderboard,
    });
  } catch (error: any) {
    console.error('Sprint GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, score = 0, total = 5, minutes = 25 } = body as {
      action: 'sprint' | 'pomodoro' | 'flashcards';
      score?: number;
      total?: number;
      minutes?: number;
    };

    const current = await getStudentStats(userId);
    const todayStr = new Date().toISOString().slice(0, 10);
    let earnedXp = 0;

    if (action === 'sprint') {
      const clampedScore = Math.max(0, Math.min(Number(score) || 0, Number(total) || 5));
      earnedXp = clampedScore * 20 + 30;
      current.bonusXp += earnedXp;
      current.sprintsCompleted += 1;
      current.lastSprintDate = todayStr;
      current.bestSprintScore = Math.max(current.bestSprintScore || 0, clampedScore);
    } else if (action === 'pomodoro') {
      const mins = Math.max(5, Math.min(Number(minutes) || 25, 90));
      earnedXp = Math.round(mins * 1.6);
      current.bonusXp += earnedXp;
      current.pomodoroMinutes += mins;
    } else if (action === 'flashcards') {
      earnedXp = 25;
      current.bonusXp += earnedXp;
      current.flashcardsCompleted += 1;
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    await prisma.setting.upsert({
      where: { key: `gamification_${userId}` },
      update: { value: JSON.stringify(current) },
      create: { key: `gamification_${userId}`, value: JSON.stringify(current) },
    });

    return NextResponse.json({
      success: true,
      earnedXp,
      stats: current,
    });
  } catch (error: any) {
    console.error('Sprint POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
