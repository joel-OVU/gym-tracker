'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Play, 
  CalendarDays, 
  History as HistoryIcon, 
  Sparkles, 
  Compass, 
  CheckCircle,
  RotateCw,
  Info
} from 'lucide-react';
import { 
  getTemplates, 
  getSessions, 
  getActiveWeek, 
  setActiveWeek, 
  startSession, 
  getExercises,
  WorkoutTemplate, 
  WorkoutSession 
} from '@/services/storage';

export default function Dashboard() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeWeek, setWeek] = useState<'A' | 'B'>('A');
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [todayTemplate, setTodayTemplate] = useState<WorkoutTemplate | null>(null);
  const [nextTemplate, setNextTemplate] = useState<WorkoutTemplate | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState({ completed: 0, total: 3 });

  // Handle client-side initialization
  useEffect(() => {
    setMounted(true);
    refreshData();
  }, []);

  const refreshData = () => {
    const currentWeek = getActiveWeek();
    setWeek(currentWeek);

    const allTemplates = getTemplates();
    setTemplates(allTemplates);

    const allSessions = getSessions();
    setSessions(allSessions);

    // Get today's day name (e.g. "Monday")
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayIndex = new Date().getDay();
    const todayName = days[todayIndex];

    // Find today's workout template for current week
    const todayWk = allTemplates.find(
      (t) => t.weekType === currentWeek && t.dayOfWeek === todayName
    );
    setTodayTemplate(todayWk || null);

    // Find next workout template
    // Ordering: Mon -> Wed -> Fri.
    let nextT: WorkoutTemplate | null = null;
    const schedule = ['Monday', 'Wednesday', 'Friday'];
    const todaySchedIndex = schedule.indexOf(todayName);

    if (todaySchedIndex !== -1 && todaySchedIndex < schedule.length - 1) {
      // Today is Mon or Wed, so next is Wed or Fri of same week
      const nextDay = schedule[todaySchedIndex + 1];
      nextT = allTemplates.find((t) => t.weekType === currentWeek && t.dayOfWeek === nextDay) || null;
    } else {
      // Today is Friday or weekend or non-training day, so next is Monday of the OTHER week
      const nextWeek = currentWeek === 'A' ? 'B' : 'A';
      nextT = allTemplates.find((t) => t.weekType === nextWeek && t.dayOfWeek === 'Monday') || null;
    }
    setNextTemplate(nextT);

    // Calculate this week's progress (Monday of current week to Sunday)
    const now = new Date();
    const currentDay = now.getDay();
    const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay; // adjust for Sunday being 0
    const mondayOfThisWeek = new Date(now);
    mondayOfThisWeek.setDate(now.getDate() + distanceToMonday);
    mondayOfThisWeek.setHours(0, 0, 0, 0);

    const sundayOfThisWeek = new Date(mondayOfThisWeek);
    sundayOfThisWeek.setDate(mondayOfThisWeek.getDate() + 6);
    sundayOfThisWeek.setHours(23, 59, 59, 999);

    const completedThisWeek = allSessions.filter((s) => {
      if (s.status !== 'completed' || !s.completedAt) return false;
      const completedDate = new Date(s.completedAt);
      return completedDate >= mondayOfThisWeek && completedDate <= sundayOfThisWeek;
    });

    setWeeklyProgress({
      completed: completedThisWeek.length,
      total: 3 // Monday, Wednesday, Friday
    });
  };

  const handleToggleWeek = () => {
    const newWeek = activeWeek === 'A' ? 'B' : 'A';
    setActiveWeek(newWeek);
    refreshData();
  };

  const handleStartWorkout = (templateId: string) => {
    const session = startSession(templateId);
    router.push(`/session/${session.id}`);
  };

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 text-sm">Loading Operating System...</p>
      </div>
    );
  }

  // Determine cardio days vs gym days
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const isRestOrCardioDay = todayName === 'Tuesday' || todayName === 'Thursday' || todayName === 'Saturday' || todayName === 'Sunday';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase">OPERATING SYSTEM</span>
          <h1 className="text-2xl font-bold text-zinc-50 flex items-center gap-2 mt-0.5">
            GymOS <Sparkles className="w-5 h-5 text-emerald-400 fill-emerald-400" />
          </h1>
        </div>
        <button
          onClick={handleToggleWeek}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg text-xs font-medium hover:bg-zinc-800 active:scale-95 transition-all"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Week {activeWeek}</span>
        </button>
      </div>

      {/* Week Progress Card */}
      <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium text-zinc-400">Weekly Progress</span>
          <span className="text-xs font-bold text-emerald-400">
            {weeklyProgress.completed} of {weeklyProgress.total} completed
          </span>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
            style={{ width: `${Math.min((weeklyProgress.completed / weeklyProgress.total) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Today's Workout Section */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Today's Focus</h2>
        
        {todayTemplate ? (
          <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-5 shadow-lg shadow-emerald-950/10 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full">
                  Training Day
                </span>
                <span className="text-xs text-zinc-400 font-medium">
                  {todayTemplate.dayOfWeek}
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-50 mt-2">{todayTemplate.name}</h3>
              <p className="text-xs text-zinc-400 mt-1 italic">{todayTemplate.focus}</p>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <span className="text-[10px] font-semibold text-zinc-500 uppercase block mb-2">Exercises Included</span>
              <ul className="text-xs text-zinc-300 space-y-1.5">
                {todayTemplate.exercises.slice(0, 4).map((ex, idx) => {
                  const exItem = templates.flatMap(t => t.exercises).find(e => e.exerciseId === ex.exerciseId);
                  const dbExercises = getExercises();
                  const name = dbExercises.find(e => e.id === ex.exerciseId)?.name || 'Exercise';
                  return (
                    <li key={idx} className="flex justify-between items-center text-zinc-400">
                      <span>• {name}</span>
                      <span className="text-zinc-500 text-[10px]">{ex.targetSets} sets × {ex.targetRepRange}</span>
                    </li>
                  );
                })}
                {todayTemplate.exercises.length > 4 && (
                  <li className="text-zinc-500 text-[10px] italic pl-2">
                    + {todayTemplate.exercises.length - 4} more exercises
                  </li>
                )}
              </ul>
            </div>

            <button
              onClick={() => handleStartWorkout(todayTemplate.id)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl shadow-lg shadow-emerald-500/25 active:scale-98 transition-all"
            >
              <Play className="w-4 h-4 fill-zinc-950 stroke-[3px]" />
              <span>Start Workout</span>
            </button>
          </div>
        ) : (
          <div className="bg-zinc-900/60 border border-zinc-850 rounded-2xl p-5 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2 py-0.5 bg-violet-500/10 text-violet-400 rounded-full">
                  Cardio / Active Recovery
                </span>
                <span className="text-xs text-zinc-400 font-medium">{todayName}</span>
              </div>
              
              <h3 className="text-base font-bold text-zinc-100 mt-2">
                {isRestOrCardioDay && (todayName === 'Tuesday' || todayName === 'Thursday') 
                  ? 'Walk / Cardio Focus' 
                  : 'Rest & Muscle Recovery'}
              </h3>
              
              <p className="text-xs text-zinc-400 mt-1">
                {isRestOrCardioDay && (todayName === 'Tuesday' || todayName === 'Thursday')
                  ? 'Aim for a 30-45 minute outdoor walk or light steady-state cardio. Focus on nasal breathing and general movement.'
                  : 'No scheduled gym training today. Keep hydration high, perform light stretching, and focus on sleep/nutrition.'}
              </p>
            </div>

            {/* If no workout today, show alternative quick action to manual templates */}
            <div className="border-t border-zinc-800 pt-4">
              <span className="text-[10px] font-semibold text-zinc-500 uppercase block mb-2">Or Start Workout Manually</span>
              <div className="grid grid-cols-2 gap-2">
                {templates.filter(t => t.weekType === activeWeek).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleStartWorkout(t.id)}
                    className="p-2.5 bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-left text-xs transition-colors"
                  >
                    <span className="font-semibold text-zinc-200 block truncate">{t.dayOfWeek}</span>
                    <span className="text-[10px] text-zinc-400 block truncate">{t.name.split(' (')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Next Up Section */}
      {nextTemplate && (
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Next Workout</h2>
          <div className="flex items-center justify-between p-3.5 bg-zinc-900 border border-zinc-850 rounded-xl">
            <div>
              <span className="text-[10px] font-bold text-zinc-400 uppercase">
                {nextTemplate.dayOfWeek} — Week {nextTemplate.weekType}
              </span>
              <h4 className="text-sm font-semibold text-zinc-200">{nextTemplate.name.split(' (')[0]}</h4>
            </div>
            <button
              onClick={() => handleStartWorkout(nextTemplate.id)}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs"
              title="Start workout now"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>
        </div>
      )}

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Link 
          href="/programme"
          className="flex flex-col items-center justify-center p-4 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 rounded-2xl text-center group transition-colors"
        >
          <CalendarDays className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform mb-2" />
          <span className="text-xs font-semibold text-zinc-200">View Programme</span>
          <span className="text-[10px] text-zinc-500 mt-0.5">2-week cycle</span>
        </Link>
        <Link 
          href="/history"
          className="flex flex-col items-center justify-center p-4 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 rounded-2xl text-center group transition-colors"
        >
          <HistoryIcon className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform mb-2" />
          <span className="text-xs font-semibold text-zinc-200">View History</span>
          <span className="text-[10px] text-zinc-500 mt-0.5">Logged sessions</span>
        </Link>
      </div>

      {/* Tips / Info */}
      <div className="p-3 bg-zinc-900/40 border border-zinc-850/50 rounded-xl flex gap-2 text-[11px] text-zinc-400">
        <Info className="w-4 h-4 text-emerald-500/80 shrink-0 mt-0.5" />
        <p>
          GymOS runs 100% locally. Tap <span className="font-semibold text-zinc-300">Week A/B</span> in the top-right to manually switch between weeks at any time.
        </p>
      </div>
    </div>
  );
}
