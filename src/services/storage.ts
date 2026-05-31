import { INITIAL_EXERCISES, INITIAL_TEMPLATES } from '@/data/initialData';

export interface Exercise {
  id: string;
  name: string;
  category: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  purpose: string;
  instructions: string[];
  commonMistakes: string[];
  alternatives: string[];
  videoUrl?: string;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  weekType: 'A' | 'B';
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  focus: string;
  exercises: {
    exerciseId: string;
    targetSets: number;
    targetRepRange: string;
    restSeconds: number;
  }[];
}

export interface WorkoutSession {
  id: string;
  workoutTemplateId?: string;
  name: string;
  date: string; // YYYY-MM-DD
  status: 'planned' | 'in-progress' | 'completed';
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export interface LoggedSet {
  id: string;
  sessionId: string;
  exerciseId: string;
  setNumber: number;
  weight: number;
  reps: number;
  rir?: number;
  notes?: string;
  createdAt: string;
}

// Helper to check if running in browser
const isBrowser = () => typeof window !== 'undefined';

const KEYS = {
  EXERCISES: 'gym_operating_system_exercises',
  TEMPLATES: 'gym_operating_system_templates',
  SESSIONS: 'gym_operating_system_sessions',
  SETS: 'gym_operating_system_logged_sets',
  ACTIVE_WEEK: 'gym_operating_system_active_week', // 'A' or 'B'
};

export function initStorage() {
  if (!isBrowser()) return;

  if (!localStorage.getItem(KEYS.EXERCISES)) {
    localStorage.setItem(KEYS.EXERCISES, JSON.stringify(INITIAL_EXERCISES));
  }
  if (!localStorage.getItem(KEYS.TEMPLATES)) {
    localStorage.setItem(KEYS.TEMPLATES, JSON.stringify(INITIAL_TEMPLATES));
  }
  if (!localStorage.getItem(KEYS.SESSIONS)) {
    localStorage.setItem(KEYS.SESSIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.SETS)) {
    localStorage.setItem(KEYS.SETS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.ACTIVE_WEEK)) {
    localStorage.setItem(KEYS.ACTIVE_WEEK, 'A');
  }
}

// --- Active Week ---
export function getActiveWeek(): 'A' | 'B' {
  if (!isBrowser()) return 'A';
  initStorage();
  return (localStorage.getItem(KEYS.ACTIVE_WEEK) as 'A' | 'B') || 'A';
}

export function setActiveWeek(week: 'A' | 'B') {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.ACTIVE_WEEK, week);
}

// --- Exercises ---
export function getExercises(): Exercise[] {
  if (!isBrowser()) return [];
  initStorage();
  return JSON.parse(localStorage.getItem(KEYS.EXERCISES) || '[]');
}

export function saveExercise(exercise: Exercise): Exercise[] {
  if (!isBrowser()) return [];
  const exercises = getExercises();
  const existingIndex = exercises.findIndex((e) => e.id === exercise.id);
  if (existingIndex > -1) {
    exercises[existingIndex] = exercise;
  } else {
    exercises.push(exercise);
  }
  localStorage.setItem(KEYS.EXERCISES, JSON.stringify(exercises));
  return exercises;
}

export function deleteExercise(id: string): Exercise[] {
  if (!isBrowser()) return [];
  const exercises = getExercises().filter((e) => e.id !== id);
  localStorage.setItem(KEYS.EXERCISES, JSON.stringify(exercises));
  return exercises;
}

// --- Templates ---
export function getTemplates(): WorkoutTemplate[] {
  if (!isBrowser()) return [];
  initStorage();
  return JSON.parse(localStorage.getItem(KEYS.TEMPLATES) || '[]');
}

export function saveTemplate(template: WorkoutTemplate): WorkoutTemplate[] {
  if (!isBrowser()) return [];
  const templates = getTemplates();
  const index = templates.findIndex((t) => t.id === template.id);
  if (index > -1) {
    templates[index] = template;
  } else {
    templates.push(template);
  }
  localStorage.setItem(KEYS.TEMPLATES, JSON.stringify(templates));
  return templates;
}

// --- Sessions ---
export function getSessions(): WorkoutSession[] {
  if (!isBrowser()) return [];
  initStorage();
  return JSON.parse(localStorage.getItem(KEYS.SESSIONS) || '[]');
}

export function getSession(id: string): WorkoutSession | undefined {
  return getSessions().find((s) => s.id === id);
}

export function startSession(templateId: string): WorkoutSession {
  if (!isBrowser()) throw new Error('Not running in browser');
  const templates = getTemplates();
  const template = templates.find((t) => t.id === templateId);

  const sessionId = Math.random().toString(36).substring(2, 11);
  const today = new Date().toISOString().split('T')[0];

  const newSession: WorkoutSession = {
    id: sessionId,
    workoutTemplateId: templateId,
    name: template ? template.name : 'Custom Workout',
    date: today,
    status: 'in-progress',
    createdAt: new Date().toISOString(),
  };

  const sessions = getSessions();
  sessions.push(newSession);
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));

  // Auto-create initial blank sets for the exercises in the template to guide the user
  if (template) {
    const allSets = getLoggedSetsRaw();
    template.exercises.forEach((item) => {
      // Create 'targetSets' blank logged sets for the user
      for (let s = 1; s <= item.targetSets; s++) {
        const blankSet: LoggedSet = {
          id: Math.random().toString(36).substring(2, 11),
          sessionId,
          exerciseId: item.exerciseId,
          setNumber: s,
          weight: 0,
          reps: 0,
          rir: 2,
          notes: '',
          createdAt: new Date().toISOString(),
        };
        allSets.push(blankSet);
      }
    });
    localStorage.setItem(KEYS.SETS, JSON.stringify(allSets));
  }

  return newSession;
}

export function updateSession(session: WorkoutSession): WorkoutSession[] {
  if (!isBrowser()) return [];
  const sessions = getSessions();
  const index = sessions.findIndex((s) => s.id === session.id);
  if (index > -1) {
    sessions[index] = session;
  } else {
    sessions.push(session);
  }
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));
  return sessions;
}

export function deleteSession(id: string) {
  if (!isBrowser()) return;
  const sessions = getSessions().filter((s) => s.id !== id);
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));

  // Also clean up associated sets
  const sets = getLoggedSetsRaw().filter((s) => s.sessionId !== id);
  localStorage.setItem(KEYS.SETS, JSON.stringify(sets));
}

// --- Logged Sets ---
function getLoggedSetsRaw(): LoggedSet[] {
  if (!isBrowser()) return [];
  initStorage();
  return JSON.parse(localStorage.getItem(KEYS.SETS) || '[]');
}

export function getLoggedSets(sessionId: string): LoggedSet[] {
  return getLoggedSetsRaw()
    .filter((s) => s.sessionId === sessionId)
    .sort((a, b) => a.setNumber - b.setNumber);
}

export function saveLoggedSet(set: LoggedSet): LoggedSet {
  if (!isBrowser()) return set;
  const sets = getLoggedSetsRaw();
  const index = sets.findIndex((s) => s.id === set.id);
  if (index > -1) {
    sets[index] = set;
  } else {
    sets.push(set);
  }
  localStorage.setItem(KEYS.SETS, JSON.stringify(sets));
  return set;
}

export function deleteLoggedSet(id: string) {
  if (!isBrowser()) return;
  const sets = getLoggedSetsRaw().filter((s) => s.id !== id);
  localStorage.setItem(KEYS.SETS, JSON.stringify(sets));
}

// Add a helper to resort set numbers if one is deleted
export function reorderSets(sessionId: string, exerciseId: string) {
  if (!isBrowser()) return;
  const allSets = getLoggedSetsRaw();
  const sessionSets = allSets.filter(
    (s) => s.sessionId === sessionId && s.exerciseId === exerciseId
  );
  
  // Sort by created time or existing setNumber
  sessionSets.sort((a, b) => a.setNumber - b.setNumber);
  
  sessionSets.forEach((set, index) => {
    set.setNumber = index + 1;
  });

  localStorage.setItem(KEYS.SETS, JSON.stringify(allSets));
}

// --- Progressive Overload helper ---
export interface ExercisePerformance {
  date: string;
  weight: number;
  reps: number;
  rir?: number;
  notes?: string;
}

export function getLastPerformance(exerciseId: string, currentSessionId?: string): ExercisePerformance[] {
  const completedSessions = getSessions()
    .filter((s) => s.status === 'completed' && s.id !== currentSessionId)
    .sort((a, b) => new Date(b.completedAt || b.createdAt).getTime() - new Date(a.completedAt || a.createdAt).getTime());

  if (completedSessions.length === 0) return [];

  const allSets = getLoggedSetsRaw();

  // Find the most recent session where this exercise was logged
  for (const session of completedSessions) {
    const exerciseSets = allSets.filter(
      (s) => s.sessionId === session.id && s.exerciseId === exerciseId
    );
    if (exerciseSets.length > 0) {
      return exerciseSets
        .sort((a, b) => a.setNumber - b.setNumber)
        .map((s) => ({
          date: session.date,
          weight: s.weight,
          reps: s.reps,
          rir: s.rir,
          notes: s.notes,
        }));
    }
  }

  return [];
}
