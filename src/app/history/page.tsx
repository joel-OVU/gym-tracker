'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, Dumbbell, Trash2, ChevronDown, ChevronUp, History as HistoryIcon, Clock } from 'lucide-react';
import { getSessions, getLoggedSets, getExercises, deleteSession, WorkoutSession, LoggedSet, Exercise } from '@/services/storage';

export default function HistoryPage() {
  const [mounted, setMounted] = useState(false);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [sets, setSets] = useState<LoggedSet[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    refreshData();
  }, []);

  const refreshData = () => {
    // We only care about completed sessions
    const completed = getSessions()
      .filter((s) => s.status === 'completed')
      .sort((a, b) => new Date(b.completedAt || b.createdAt).getTime() - new Date(a.completedAt || a.createdAt).getTime());
    
    setSessions(completed);
    setExercises(getExercises());
    // Get all logged sets in existence to cross-reference
    // In Supabase we'd query them lazily, here we can just load them
    // since it's local storage and very fast.
    const allSets = getLoggedSets(''); // wait, getLoggedSets('') gets sets for empty sessionId, let's load all sets by querying localStorage directly or updating getLoggedSets to get all when empty.
    // Let's get sets for each session.
    const fetchedSets: LoggedSet[] = [];
    completed.forEach(s => {
      fetchedSets.push(...getLoggedSets(s.id));
    });
    setSets(fetchedSets);
  };

  const handleToggleExpand = (id: string) => {
    setExpandedSessionId(expandedSessionId === id ? null : id);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent expanding/collapsing when clicking delete
    if (confirm('Are you sure you want to permanently delete this workout log from your history?')) {
      deleteSession(id);
      refreshData();
      if (expandedSessionId === id) setExpandedSessionId(null);
    }
  };

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 text-sm font-medium">Loading History...</p>
      </div>
    );
  }

  // Helper to format date beautifully
  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Helper to calculate total weight lifted or total sets
  const getSessionStats = (sessionId: string) => {
    const sessionSets = sets.filter(s => s.sessionId === sessionId);
    const totalVolume = sessionSets.reduce((sum, s) => sum + (s.weight * s.reps), 0);
    const uniqueExercises = new Set(sessionSets.map(s => s.exerciseId)).size;
    return {
      setsCount: sessionSets.length,
      exercisesCount: uniqueExercises,
      volume: totalVolume
    };
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Page Header */}
      <div>
        <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase">HISTORY JOURNAL</span>
        <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">Training History</h1>
        <p className="text-xs text-zinc-400 mt-1">
          Review your previous training performance and track progression volume.
        </p>
      </div>

      {/* History List */}
      {sessions.length > 0 ? (
        <div className="space-y-3">
          {sessions.map((sess) => {
            const isExpanded = expandedSessionId === sess.id;
            const stats = getSessionStats(sess.id);
            const sessionSets = sets.filter((s) => s.sessionId === sess.id);

            // Group sets by exercise
            const setsGroupedByExercise: Record<string, LoggedSet[]> = {};
            sessionSets.forEach((set) => {
              if (!setsGroupedByExercise[set.exerciseId]) {
                setsGroupedByExercise[set.exerciseId] = [];
              }
              setsGroupedByExercise[set.exerciseId].push(set);
            });

            return (
              <div 
                key={sess.id}
                className="bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden transition-all duration-200"
              >
                {/* Header Collapsible Trigger */}
                <div 
                  onClick={() => handleToggleExpand(sess.id)}
                  className="p-4 hover:bg-zinc-850/50 cursor-pointer flex justify-between items-center transition-colors"
                >
                  <div className="space-y-1 pr-4">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">
                      {sess.completedAt ? formatDate(sess.completedAt) : formatDate(sess.createdAt)}
                    </span>
                    <h3 className="text-sm font-bold text-zinc-100">{sess.name}</h3>
                    
                    <div className="flex gap-3 text-[10px] text-zinc-450 font-semibold pt-1">
                      <span className="flex items-center gap-1">
                        <Dumbbell className="w-3 h-3 text-emerald-400" />
                        {stats.exercisesCount} Exercises
                      </span>
                      <span>•</span>
                      <span>{stats.setsCount} Sets</span>
                      {stats.volume > 0 && (
                        <>
                          <span>•</span>
                          <span>{stats.volume.toLocaleString()} kg Volume</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={(e) => handleDeleteSession(sess.id, e)}
                      className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-800/50 transition-colors"
                      title="Delete log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    )}
                  </div>
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-zinc-850/60 bg-zinc-900/40 space-y-4">
                    {Object.keys(setsGroupedByExercise).map((exId) => {
                      const exDetail = exercises.find((e) => e.id === exId);
                      const exerciseSets = setsGroupedByExercise[exId];

                      return (
                        <div key={exId} className="space-y-1.5">
                          <span className="text-xs font-bold text-emerald-400">
                            {exDetail?.name || 'Unknown Exercise'}
                          </span>
                          
                          <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl overflow-hidden divide-y divide-zinc-900">
                            {exerciseSets
                              .sort((a, b) => a.setNumber - b.setNumber)
                              .map((set) => (
                                <div 
                                  key={set.id}
                                  className="p-2.5 text-xs flex justify-between items-center text-zinc-300"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="w-4 h-4 flex items-center justify-center text-[9px] bg-zinc-800 text-zinc-450 font-bold rounded-full">
                                      {set.setNumber}
                                    </span>
                                    <span className="font-semibold text-zinc-200">
                                      {set.weight}kg × {set.reps}
                                    </span>
                                    <span className="text-[10px] text-zinc-500">
                                      ({set.rir !== undefined ? `${set.rir} RIR` : '—'})
                                    </span>
                                  </div>
                                  {set.notes && (
                                    <span className="text-[10px] text-zinc-450 italic max-w-[150px] truncate">
                                      {set.notes}
                                    </span>
                                  )}
                                </div>
                              ))}
                          </div>
                        </div>
                      );
                    })}

                    {sess.notes && (
                      <div className="border-t border-zinc-850/60 pt-3 text-xs">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Session Notes</span>
                        <p className="text-zinc-400 italic bg-zinc-950/30 p-2.5 border border-zinc-900 rounded-xl leading-relaxed">
                          "{sess.notes}"
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center bg-zinc-900/60 border border-zinc-850 border-dashed rounded-2xl">
          <HistoryIcon className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-zinc-400">No workout logs found</h3>
          <p className="text-xs text-zinc-500 mt-1 max-w-[200px] mx-auto">
            Your completed gym sessions will show up here. Go back to Dashboard and start a workout!
          </p>
        </div>
      )}
    </div>
  );
}
