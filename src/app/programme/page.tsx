'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Play, Sparkles, Check } from 'lucide-react';
import { 
  getTemplates, 
  getExercises, 
  getActiveWeek, 
  setActiveWeek, 
  startSession, 
  WorkoutTemplate, 
  Exercise 
} from '@/services/storage';

export default function ProgrammePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeWeek, setWeek] = useState<'A' | 'B'>('A');
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [selectedWeekTab, setSelectedWeekTab] = useState<'A' | 'B'>('A');

  useEffect(() => {
    setMounted(true);
    const week = getActiveWeek();
    setWeek(week);
    setSelectedWeekTab(week);
    setTemplates(getTemplates());
    setExercises(getExercises());
  }, []);

  const handleToggleActiveWeek = (week: 'A' | 'B') => {
    setActiveWeek(week);
    setWeek(week);
  };

  const handleStartWorkout = (templateId: string) => {
    const session = startSession(templateId);
    router.push(`/session/${session.id}`);
  };

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 text-sm font-medium">Loading Programme...</p>
      </div>
    );
  }

  // Get full schedule for a week
  const getScheduleForWeek = (week: 'A' | 'B') => {
    const weekTemplates = templates.filter((t) => t.weekType === week);
    
    // We construct a standard week layout
    return [
      {
        day: 'Monday',
        type: 'lift',
        template: weekTemplates.find((t) => t.dayOfWeek === 'Monday')
      },
      {
        day: 'Tuesday',
        type: 'cardio',
        title: 'Walk / Cardio Day',
        focus: 'Active recovery and cardiovascular conditioning',
        description: '30–45 mins outdoor walking or low intensity cardio.'
      },
      {
        day: 'Wednesday',
        type: 'lift',
        template: weekTemplates.find((t) => t.dayOfWeek === 'Wednesday')
      },
      {
        day: 'Thursday',
        type: 'cardio',
        title: 'Walk / Cardio Day',
        focus: 'Active recovery and cardiovascular conditioning',
        description: '30–45 mins outdoor walking or low intensity cardio.'
      },
      {
        day: 'Friday',
        type: 'lift',
        template: weekTemplates.find((t) => t.dayOfWeek === 'Friday')
      },
      {
        day: 'Weekend',
        type: 'rest',
        title: 'Rest & Recovery',
        focus: 'Systemic fatigue dissipation and sleep focus',
        description: 'Light stretching, nutrition overload, full recovery.'
      }
    ];
  };

  const currentSchedule = getScheduleForWeek(selectedWeekTab);

  return (
    <div className="space-y-6 pb-6">
      {/* Page Header */}
      <div>
        <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase">TRAINING CYCLE</span>
        <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">Two-Week Programme</h1>
        <p className="text-xs text-zinc-400 mt-1">
          Alternate between Weeks A & B. Track progressive overload targets across both.
        </p>
      </div>

      {/* Week Selector Tabs */}
      <div className="grid grid-cols-2 p-1.5 bg-zinc-900 border border-zinc-800 rounded-xl">
        <button
          onClick={() => setSelectedWeekTab('A')}
          className={`py-2 text-xs font-bold rounded-lg transition-all ${
            selectedWeekTab === 'A'
              ? 'bg-zinc-800 text-zinc-50 shadow-md'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Week A
          {activeWeek === 'A' && (
            <span className="ml-1.5 inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          )}
        </button>
        <button
          onClick={() => setSelectedWeekTab('B')}
          className={`py-2 text-xs font-bold rounded-lg transition-all ${
            selectedWeekTab === 'B'
              ? 'bg-zinc-800 text-zinc-50 shadow-md'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Week B
          {activeWeek === 'B' && (
            <span className="ml-1.5 inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          )}
        </button>
      </div>

      {/* Active Week Utility Panel */}
      <div className="flex items-center justify-between p-3 bg-zinc-900/40 border border-zinc-850 rounded-xl text-xs">
        <span className="text-zinc-400 font-medium">Currently active week is:</span>
        <div className="flex gap-2">
          {(['A', 'B'] as const).map((w) => (
            <button
              key={w}
              onClick={() => handleToggleActiveWeek(w)}
              className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                activeWeek === w
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                  : 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-zinc-300'
              }`}
            >
              Week {w} {activeWeek === w && '✓'}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule Render */}
      <div className="space-y-4">
        {currentSchedule.map((dayItem, idx) => {
          if (dayItem.type === 'lift') {
            const temp = dayItem.template;
            if (!temp) return null;

            return (
              <div 
                key={idx}
                className="bg-zinc-900 border border-zinc-850 rounded-2xl p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">
                      {dayItem.day}
                    </span>
                    <h3 className="text-base font-bold text-zinc-100">{temp.name.split(' (')[0]}</h3>
                    <p className="text-[11px] text-zinc-400 italic mt-0.5">{temp.focus}</p>
                  </div>
                  <button
                    onClick={() => handleStartWorkout(temp.id)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-lg text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
                  >
                    <Play className="w-3 h-3 fill-zinc-950" />
                    <span>Start</span>
                  </button>
                </div>

                <div className="border-t border-zinc-800 pt-2.5">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-1.5">
                    Exercise Plan ({temp.exercises.length} items)
                  </span>
                  <div className="space-y-1">
                    {temp.exercises.map((item, exIdx) => {
                      const exDetail = exercises.find((e) => e.id === item.exerciseId);
                      return (
                        <div key={exIdx} className="flex justify-between items-center text-xs">
                          <span className="text-zinc-300 font-medium">
                            {exIdx + 1}. {exDetail?.name || 'Exercise'}
                          </span>
                          <span className="text-zinc-500 text-[10px]">
                            {item.targetSets}s × {item.targetRepRange}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          } else {
            // Cardio / Rest day
            const isCardio = dayItem.type === 'cardio';
            return (
              <div 
                key={idx}
                className="bg-zinc-900/40 border border-zinc-900/80 rounded-2xl p-4"
              >
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">
                  {dayItem.day}
                </span>
                <h3 className="text-sm font-bold text-zinc-200 mt-0.5">{dayItem.title}</h3>
                <p className="text-xs text-zinc-400 mt-1">{dayItem.description}</p>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
