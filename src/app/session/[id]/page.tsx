'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  Play, 
  Trash2, 
  Plus, 
  Check, 
  HelpCircle, 
  Clock, 
  Save, 
  X, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  ChevronLeft,
  Pause
} from 'lucide-react';
import { 
  getSession, 
  getLoggedSets, 
  getExercises, 
  saveLoggedSet, 
  deleteLoggedSet, 
  updateSession, 
  deleteSession,
  getLastPerformance,
  reorderSets,
  WorkoutSession,
  LoggedSet,
  Exercise,
  getTemplates
} from '@/services/storage';

export default function WorkoutSessionPage() {
  const router = useRouter();
  const params = useParams();
  const sessionId = params.id as string;

  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<WorkoutSession | null>(null);
  const [sessionSets, setSessionSets] = useState<LoggedSet[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [templateExercises, setTemplateExercises] = useState<{ exerciseId: string; targetSets: number; targetRepRange: string; restSeconds: number }[]>([]);
  const [activeTab, setActiveTab] = useState<number>(0); // Tab index or exercise index
  
  // Exercise guides overlay modal
  const [guideExercise, setGuideExercise] = useState<Exercise | null>(null);

  // Help definitions overlay modal
  const [helpTerm, setHelpTerm] = useState<'RIR' | 'Overload' | null>(null);

  // Rest Timer States
  const [restTimeLeft, setRestTimeLeft] = useState<number | null>(null);
  const [restTotal, setRestTotal] = useState<number>(90);
  const [isRestActive, setIsRestActive] = useState<boolean>(false);
  const restTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Completed sets local tracking map for UI checks
  const [completedSetIds, setCompletedSetIds] = useState<Record<string, boolean>>({});

  // Session duration timer
  const [duration, setDuration] = useState('00:00');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger Web Audio API double beep when rest finishes
  const triggerRestBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
      
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(880, ctx.currentTime);
        gain2.gain.setValueAtTime(0.06, ctx.currentTime);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.12);
      }, 200);
    } catch (e) {
      console.log('AudioContext blocked/unsupported');
    }
  };

  const startRestTimer = (seconds: number) => {
    if (restTimerRef.current) clearTimeout(restTimerRef.current);
    setRestTotal(seconds);
    setRestTimeLeft(seconds);
    setIsRestActive(true);
  };

  const handleToggleRestPlay = () => {
    setIsRestActive(!isRestActive);
  };

  const handleAdjustRestTime = (amount: number) => {
    setRestTimeLeft(prev => {
      if (prev === null) return null;
      const next = prev + amount;
      if (next <= 0) {
        setIsRestActive(false);
        return null;
      }
      if (next > restTotal) {
        setRestTotal(next);
      }
      return next;
    });
  };

  const handleSkipRest = () => {
    setIsRestActive(false);
    setRestTimeLeft(null);
  };

  // Tick rest timer
  useEffect(() => {
    if (isRestActive && restTimeLeft !== null && restTimeLeft > 0) {
      restTimerRef.current = setTimeout(() => {
        setRestTimeLeft(prev => {
          if (prev === null) return null;
          if (prev <= 1) {
            triggerRestBeep();
            setIsRestActive(false);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (restTimerRef.current) clearTimeout(restTimerRef.current);
    };
  }, [isRestActive, restTimeLeft]);

  useEffect(() => {
    setMounted(true);
    const sess = getSession(sessionId);
    if (!sess || sess.status === 'completed') {
      router.push('/');
      return;
    }

    setSession(sess);
    setExercises(getExercises());
    refreshSets(sessionId);

    // If session has template, extract targets
    const templates = getTemplates();
    const temp = templates.find((t) => t.id === sess.workoutTemplateId);
    if (temp) {
      setTemplateExercises(temp.exercises);
    }

    // Start Timer
    const startTime = new Date(sess.createdAt).getTime();
    timerRef.current = setInterval(() => {
      const diff = Date.now() - startTime;
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      const pad = (n: number) => n.toString().padStart(2, '0');
      if (hours > 0) {
        setDuration(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
      } else {
        setDuration(`${pad(minutes)}:${pad(seconds)}`);
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sessionId]);

  const refreshSets = (id: string) => {
    const sets = getLoggedSets(id);
    setSessionSets(sets);
  };

  const handleWeightChange = (set: LoggedSet, value: string) => {
    const numValue = parseFloat(value) || 0;
    const updated = { ...set, weight: numValue };
    saveLoggedSet(updated);
    setSessionSets(prev => prev.map(s => s.id === set.id ? updated : s));
  };

  const handleRepsChange = (set: LoggedSet, value: string) => {
    const numValue = parseInt(value) || 0;
    const updated = { ...set, reps: numValue };
    saveLoggedSet(updated);
    setSessionSets(prev => prev.map(s => s.id === set.id ? updated : s));
  };

  const handleRirChange = (set: LoggedSet, value: string) => {
    const numValue = parseInt(value) || 0;
    const updated = { ...set, rir: numValue };
    saveLoggedSet(updated);
    setSessionSets(prev => prev.map(s => s.id === set.id ? updated : s));
  };

  const handleNotesChange = (set: LoggedSet, value: string) => {
    const updated = { ...set, notes: value };
    saveLoggedSet(updated);
    setSessionSets(prev => prev.map(s => s.id === set.id ? updated : s));
  };

  const handleAddSet = (exerciseId: string) => {
    const exerciseSets = sessionSets.filter(s => s.exerciseId === exerciseId);
    const nextSetNumber = exerciseSets.length + 1;
    
    // Default to last set weight/reps if available, otherwise 0
    const lastSet = exerciseSets[exerciseSets.length - 1];

    const newSet: LoggedSet = {
      id: Math.random().toString(36).substring(2, 11),
      sessionId,
      exerciseId,
      setNumber: nextSetNumber,
      weight: lastSet ? lastSet.weight : 0,
      reps: lastSet ? lastSet.reps : 0,
      rir: lastSet ? lastSet.rir : 2,
      notes: '',
      createdAt: new Date().toISOString()
    };

    saveLoggedSet(newSet);
    refreshSets(sessionId);
  };

  const handleDeleteSet = (setId: string, exerciseId: string) => {
    deleteLoggedSet(setId);
    reorderSets(sessionId, exerciseId);
    refreshSets(sessionId);

    // Remove from completed tracking
    setCompletedSetIds(prev => {
      const copy = { ...prev };
      delete copy[setId];
      return copy;
    });
  };

  const handleToggleSetComplete = (setId: string) => {
    const wasCompleted = completedSetIds[setId] || false;
    setCompletedSetIds(prev => ({
      ...prev,
      [setId]: !prev[setId]
    }));

    if (!wasCompleted) {
      // Start rest timer using target rest seconds
      const restSeconds = currentExerciseTarget?.restSeconds || 90;
      startRestTimer(restSeconds);
    }
  };

  const handleCancelWorkout = () => {
    if (confirm('Cancel this workout? All progress from this session will be permanently deleted.')) {
      deleteSession(sessionId);
      router.push('/');
    }
  };

  const handleCompleteWorkout = () => {
    if (!session) return;
    
    const completedSession: WorkoutSession = {
      ...session,
      status: 'completed',
      completedAt: new Date().toISOString()
    };

    updateSession(completedSession);
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    router.push('/history');
  };

  // Stepper increment helpers
  const adjustWeight = (set: LoggedSet, amount: number) => {
    const currentVal = set.weight || 0;
    const nextVal = Math.max(0, currentVal + amount);
    handleWeightChange(set, nextVal.toString());
  };

  const adjustReps = (set: LoggedSet, amount: number) => {
    const currentVal = set.reps || 0;
    const nextVal = Math.max(0, currentVal + amount);
    handleRepsChange(set, nextVal.toString());
  };

  if (!mounted || !session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 text-sm">Initializing training session...</p>
      </div>
    );
  }

  // Get active exercise IDs in this template/session
  const exerciseIds = templateExercises.map(te => te.exerciseId);
  const currentExerciseId = exerciseIds[activeTab];
  const currentExercise = exercises.find(e => e.id === currentExerciseId);
  const currentExerciseTarget = templateExercises.find(te => te.exerciseId === currentExerciseId);
  const currentExerciseSets = sessionSets.filter(s => s.exerciseId === currentExerciseId);

  // Progressive Overload calculations based on previous performance
  const lastPerformanceSets = currentExerciseId ? getLastPerformance(currentExerciseId, sessionId) : [];
  
  // Calculate Goals
  // Let's take the first set or top set from last time
  const topLastSet = lastPerformanceSets.length > 0 ? lastPerformanceSets[0] : null;
  let targetSuggestion = '';
  if (topLastSet) {
    const lastWeight = topLastSet.weight;
    const lastReps = topLastSet.reps;
    targetSuggestion = `${lastWeight}kg × ${lastReps + 1}+ or ${lastWeight + 2}kg × ${Math.max(lastReps - 2, 6)}`;
  }

  return (
    <div className="flex flex-col min-h-screen -mx-4 px-4 bg-zinc-950 pb-28">
      {/* Session Top Sticky Header */}
      <div className="sticky top-0 z-35 bg-zinc-950/90 border-b border-zinc-900 backdrop-blur-md -mx-4 px-4 py-3 flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-mono font-bold text-emerald-400 tracking-wider">{duration}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCancelWorkout}
            className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-lg text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleCompleteWorkout}
            className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md shadow-emerald-500/10"
          >
            <Check className="w-3.5 h-3.5 stroke-[3px]" />
            <span>Finish</span>
          </button>
        </div>
      </div>

      {/* Session Meta */}
      <div className="mb-4">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Active Session</span>
        <h1 className="text-xl font-extrabold text-zinc-100 leading-tight mt-0.5">{session.name}</h1>
      </div>

      {/* Exercise Tabs Navigator */}
      <div className="flex items-center justify-between gap-1.5 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 mb-4 border-b border-zinc-900">
        {templateExercises.map((te, idx) => {
          const ex = exercises.find(e => e.id === te.exerciseId);
          const isSelected = idx === activeTab;
          
          // Count completed sets for this exercise
          const exSets = sessionSets.filter(s => s.exerciseId === te.exerciseId);
          const compCount = exSets.filter(s => completedSetIds[s.id]).length;
          const isFullyCompleted = exSets.length > 0 && compCount === exSets.length;

          return (
            <button
              key={te.exerciseId}
              onClick={() => setActiveTab(idx)}
              className={`px-3 py-2 rounded-xl text-left transition-all border shrink-0 min-w-[100px] max-w-[130px] ${
                isSelected 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-500/5' 
                  : isFullyCompleted
                    ? 'bg-zinc-900/60 border-zinc-850 text-zinc-450 opacity-70'
                    : 'bg-zinc-900 border-zinc-900 text-zinc-300 hover:text-zinc-100'
              }`}
            >
              <div className="text-[9px] font-bold tracking-wider uppercase truncate block">
                Ex {idx + 1}
              </div>
              <div className="text-xs font-bold truncate block mt-0.5">
                {ex?.name || 'Loading...'}
              </div>
              <div className="text-[9px] mt-1 font-semibold flex items-center justify-between">
                <span>{compCount}/{exSets.length} sets</span>
                {isFullyCompleted && <Check className="w-3 h-3 text-emerald-400 stroke-[3px]" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Current Exercise Detail Panel */}
      {currentExercise && currentExerciseTarget ? (
        <div className="space-y-5">
          {/* Title & Guide Button */}
          <div className="bg-zinc-900 border border-zinc-850 rounded-2xl p-4 space-y-3.5">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                  Target: {currentExerciseTarget.targetSets} sets × {currentExerciseTarget.targetRepRange} (Rest: {currentExerciseTarget.restSeconds}s)
                </span>
                <h2 className="text-lg font-bold text-zinc-100 mt-1">{currentExercise.name}</h2>
                <div className="flex gap-2 items-center flex-wrap mt-1.5">
                  <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                    {currentExercise.category}
                  </span>
                  <span className="text-[9px] text-zinc-500">
                    {currentExercise.primaryMuscles.join(', ')}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setGuideExercise(currentExercise)}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-350 rounded-lg text-[10px] font-bold transition-colors shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Guide</span>
              </button>
            </div>

            {/* Overload benchmark data */}
            {lastPerformanceSets.length > 0 ? (
              <div className="border-t border-zinc-850 pt-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-zinc-300">Progressive Overload Target:</span>
                  <button onClick={() => setHelpTerm('Overload')} type="button" className="text-zinc-500 hover:text-emerald-400 cursor-pointer" title="What is Progressive Overload?">
                    <HelpCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-zinc-950/60 rounded-lg border border-zinc-900">
                    <span className="text-[9px] text-zinc-500 font-medium block">LAST SESSION</span>
                    <span className="font-bold text-zinc-200 block mt-0.5">
                      {topLastSet ? `${topLastSet.weight}kg × ${topLastSet.reps}` : '—'}
                    </span>
                  </div>
                  <div className="p-2 bg-emerald-500/5 rounded-lg border border-emerald-500/10">
                    <span className="text-[9px] text-emerald-400 font-semibold block">AIM FOR TODAY</span>
                    <span className="font-bold text-emerald-300 block mt-0.5 truncate">
                      {targetSuggestion || 'Beat last logs'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border-t border-zinc-850 pt-2 text-[10px] text-zinc-500 italic">
                First time logging this exercise. Establish a baseline today.
              </div>
            )}
          </div>

          {/* Sets Logger Table */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-1">LOG SET DETAILS</span>
            
            <div className="space-y-2.5">
              {currentExerciseSets.map((set, sIdx) => {
                const isCompleted = completedSetIds[set.id] || false;
                const prevPerformance = lastPerformanceSets[sIdx];

                return (
                  <div 
                    key={set.id}
                    className={`flex flex-col gap-2 p-3 rounded-2xl border set-row-transition ${
                      isCompleted 
                        ? 'glass-panel-active opacity-70 animate-check-pop' 
                        : 'glass-panel'
                    }`}
                  >
                    {/* Top Row: Set Number, Prev, Done Check */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full ${
                          isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {set.setNumber}
                        </span>
                        {prevPerformance && (
                          <span className="text-[10px] text-zinc-500 font-medium">
                            Prev: {prevPerformance.weight}kg × {prevPerformance.reps}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDeleteSet(set.id, set.exerciseId)}
                          className="p-1.5 text-zinc-500 hover:text-red-400 rounded transition-colors"
                          title="Delete set"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleSetComplete(set.id)}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg border transition-all ${
                            isCompleted 
                              ? 'bg-emerald-500 border-emerald-500 text-zinc-950 shadow shadow-emerald-500/10' 
                              : 'border-zinc-750 text-zinc-500 hover:border-zinc-650'
                          }`}
                        >
                          <Check className={`w-4 h-4 ${isCompleted ? 'stroke-[3.5px]' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Middle Row: Weight & Reps Steppers */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Weight Stepper */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-zinc-500 uppercase block pl-0.5">WEIGHT (kg)</span>
                        <div className="flex items-center bg-zinc-950/80 border border-zinc-800 rounded-xl overflow-hidden p-1">
                          <button
                            onClick={() => adjustWeight(set, -2.5)}
                            className="w-8 h-8 flex items-center justify-center text-xs font-bold text-zinc-400 hover:text-zinc-200 active:scale-90"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            step="0.5"
                            value={set.weight || ''}
                            onChange={(e) => handleWeightChange(set, e.target.value)}
                            placeholder="0"
                            disabled={isCompleted}
                            className="flex-1 text-center bg-transparent border-none text-xs font-bold focus:outline-none text-zinc-100 p-0"
                          />
                          <button
                            onClick={() => adjustWeight(set, 2.5)}
                            className="w-8 h-8 flex items-center justify-center text-xs font-bold text-zinc-400 hover:text-zinc-200 active:scale-90"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Reps Stepper */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-zinc-500 uppercase block pl-0.5">REPS</span>
                        <div className="flex items-center bg-zinc-950/80 border border-zinc-800 rounded-xl overflow-hidden p-1">
                          <button
                            onClick={() => adjustReps(set, -1)}
                            className="w-8 h-8 flex items-center justify-center text-xs font-bold text-zinc-400 hover:text-zinc-200 active:scale-90"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={set.reps || ''}
                            onChange={(e) => handleRepsChange(set, e.target.value)}
                            placeholder="0"
                            disabled={isCompleted}
                            className="flex-1 text-center bg-transparent border-none text-xs font-bold focus:outline-none text-zinc-100 p-0"
                          />
                          <button
                            onClick={() => adjustReps(set, 1)}
                            className="w-8 h-8 flex items-center justify-center text-xs font-bold text-zinc-400 hover:text-zinc-200 active:scale-90"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: RIR Selector & Optional Note */}
                    <div className="grid grid-cols-2 gap-3 mt-0.5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] font-bold text-zinc-500 uppercase block pl-0.5">RIR</span>
                          <button onClick={() => setHelpTerm('RIR')} type="button" className="text-zinc-500 hover:text-emerald-400 cursor-pointer" title="What is RIR?">
                            <HelpCircle className="w-2.5 h-2.5" />
                          </button>
                        </div>
                        <select
                          value={set.rir !== undefined ? set.rir : 2}
                          onChange={(e) => handleRirChange(set, e.target.value)}
                          disabled={isCompleted}
                          className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl p-2 font-medium focus:outline-none focus:border-emerald-500/50"
                        >
                          <option value="0">0 (Max Effort)</option>
                          <option value="1">1 RIR</option>
                          <option value="2">2 RIR</option>
                          <option value="3">3 RIR</option>
                          <option value="4">4 RIR</option>
                          <option value="5">5+ (Warmup)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-zinc-500 uppercase block pl-0.5">NOTES</span>
                        <input
                          type="text"
                          placeholder="e.g. felt easy"
                          value={set.notes || ''}
                          onChange={(e) => handleNotesChange(set, e.target.value)}
                          disabled={isCompleted}
                          className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl p-2 placeholder:text-zinc-650 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => handleAddSet(currentExerciseId)}
              className="w-full flex items-center justify-center gap-1.5 py-3 mt-2 bg-zinc-900 border border-zinc-850 hover:bg-zinc-850 hover:border-zinc-800 text-zinc-300 hover:text-zinc-100 rounded-xl text-xs font-semibold transition-all active:scale-98"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Add Set</span>
            </button>
          </div>

          {/* Quick prev/next exercise buttons */}
          <div className="flex gap-3 pt-4 border-t border-zinc-900">
            <button
              onClick={() => setActiveTab(prev => Math.max(0, prev - 1))}
              disabled={activeTab === 0}
              className={`flex-1 py-3 border rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === 0 
                  ? 'border-zinc-900 text-zinc-600 cursor-not-allowed opacity-50' 
                  : 'bg-zinc-900 border-zinc-850 text-zinc-300 hover:bg-zinc-850'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Ex</span>
            </button>
            <button
              onClick={() => setActiveTab(prev => Math.min(exerciseIds.length - 1, prev + 1))}
              disabled={activeTab === exerciseIds.length - 1}
              className={`flex-1 py-3 border rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === exerciseIds.length - 1 
                  ? 'border-zinc-900 text-zinc-600 cursor-not-allowed opacity-50' 
                  : 'bg-zinc-900 border-zinc-850 text-zinc-350 hover:bg-zinc-850'
              }`}
            >
              <span>Next Exercise</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-zinc-500 text-xs">
          Loading active workout exercises template...
        </div>
      )}

      {/* Guide Detail Modal */}
      {guideExercise && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-t-3xl max-h-[80vh] overflow-y-auto shadow-2xl p-5 space-y-4 animate-in slide-in-from-bottom duration-200">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded">
                  {guideExercise.category}
                </span>
                <h3 className="text-base font-extrabold text-zinc-50 mt-1">{guideExercise.name}</h3>
              </div>
              <button
                onClick={() => setGuideExercise(null)}
                className="p-1.5 bg-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-lg"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-bold text-zinc-500 uppercase">Purpose</span>
              <p className="text-zinc-350 italic">"{guideExercise.purpose}"</p>
            </div>

            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-bold text-zinc-500 uppercase">Instructions</span>
              <ol className="text-zinc-300 space-y-1 list-decimal pl-4 leading-relaxed">
                {guideExercise.instructions.map((inst, index) => (
                  <li key={index}>{inst}</li>
                ))}
              </ol>
            </div>

            {guideExercise.commonMistakes.length > 0 && (
              <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3 text-xs">
                <span className="text-[10px] font-bold text-amber-400 uppercase flex items-center gap-1 mb-1">
                  <AlertTriangle className="w-3 h-3 fill-amber-500/10" />
                  Common Mistakes
                </span>
                <ul className="text-amber-300/80 space-y-0.5 list-disc pl-4">
                  {guideExercise.commonMistakes.map((mistake, index) => (
                    <li key={index}>{mistake}</li>
                  ))}
                </ul>
              </div>
            )}

            {guideExercise.alternatives.length > 0 && (
              <div className="bg-zinc-850/50 border border-zinc-800 rounded-xl p-3 text-xs space-y-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">Alternatives</span>
                <div className="flex flex-wrap gap-1">
                  {guideExercise.alternatives.map((altName, i) => (
                    <span key={i} className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded">
                      {altName}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Glossaries / Info Help Modal */}
      {helpTerm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-xs rounded-2xl shadow-2xl p-5 space-y-4 animate-in fade-in duration-200">
            <div className="flex justify-between items-start">
              <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">
                {helpTerm === 'RIR' ? 'What is RIR?' : 'What is Progressive Overload?'}
              </h3>
              <button
                onClick={() => setHelpTerm(null)}
                className="p-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded-md"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <p className="text-xs text-zinc-350 leading-relaxed">
              {helpTerm === 'RIR' 
                ? 'RIR (Reps in Reserve) measures how many more clean reps you could have performed before hitting muscular failure. 0 RIR means absolute failure (you could not do another rep). 2 RIR means you stopped the set when you could have done exactly 2 more clean reps. Aiming for 1-2 RIR ensures high training intensity.'
                : 'Progressive Overload is the practice of increasing weight or reps over time. GymOS compares your logs with your last session and calculates an optimal targets goal (e.g. adding 1 rep or slightly more weight) so your muscles keep adapting and growing.'}
            </p>
            <button
              onClick={() => setHelpTerm(null)}
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold rounded-xl"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Rest Timer Banner */}
      {restTimeLeft !== null && (
        <div className="fixed bottom-4 left-4 right-4 z-40 bg-zinc-900/95 border border-emerald-500/30 rounded-2xl shadow-2xl max-w-sm mx-auto overflow-hidden animate-in slide-in-from-bottom duration-300">
          {/* Progress bar line */}
          <div className="w-full h-1 bg-zinc-800">
            <div 
              className="h-full bg-emerald-500 transition-all duration-1000"
              style={{ width: `${(restTimeLeft / restTotal) * 100}%` }}
            />
          </div>
          <div className="p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest block">Resting</span>
                <span className="text-sm font-mono font-bold text-zinc-250 block -mt-0.5">
                  {Math.floor(restTimeLeft / 60)}:{String(restTimeLeft % 60).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleAdjustRestTime(15)}
                className="px-2 py-1 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 font-bold rounded-lg text-[10px] transition-colors"
                title="Add 15 seconds"
              >
                +15s
              </button>
              <button
                onClick={handleToggleRestPlay}
                className="w-7 h-7 flex items-center justify-center bg-zinc-800 hover:bg-zinc-750 text-zinc-300 rounded-lg transition-colors"
                title={isRestActive ? 'Pause rest' : 'Resume rest'}
              >
                {isRestActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>
              <button
                onClick={handleSkipRest}
                className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg text-[10px] transition-colors"
                title="Skip rest"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
