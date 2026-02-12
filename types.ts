
export type Goal = 'bajar_peso' | 'tonificar' | 'postura' | 'alivio_dolor';
export type Level = 'principiante' | 'intermedio' | 'avanzado';
export type Frequency = '3_dias' | '4_dias' | '5_dias';

export interface UserProfile {
  id?: string;
  email?: string;
  name: string;
  age?: number;
  weight?: number;
  height?: number;
  goal: Goal; // Synced with 'objetivo'
  focusAreas?: string[];
  frequency?: Frequency;
  location?: 'en_casa' | 'con_accesorios';

  // Global Data Structure (app_user_data)
  nivel_selecionado: 'Iniciante' | 'Intermediario' | 'Avancado';

  dia_atual: {
    Iniciante: number;
    Intermediario: number;
    Avancado: number;
  };

  data_inicio: {
    Iniciante: string | null;
    Intermediario: string | null;
    Avancado: string | null;
  };

  treinos_concluidos: Array<{
    nivel: string;
    dia: number;
    data: string;
    duracao: number;
  }>;

  tempo_total_treinado_min: number;
  streak_atual: number;
  maior_streak: number;
  ultima_data_treino: string | null;
  conquistas: string[]; // List of IDs

  // Legacy/Optional fields kept for compatibility during migration
  progress: number;
  workoutsDone: number;
  totalMinutes: number;
  lastWorkoutDate?: string;
  achievements: string[]; // Alias to conquistas
  currentExperience?: number;
  currentLevel?: number;
  caloriesBurned?: number;
  workoutHistory?: any[]; // Alias to treinos_concluidos

  // Deprecated flat fields
  dia_atual_iniciante?: number;
  dia_atual_intermediario?: number;
  dia_atual_avancado?: number;
  data_inicio_iniciante?: string;
  data_inicio_intermediario?: string;
  data_inicio_avancado?: string;
  wearableConnected: boolean; // Keep for UI
  photo_url?: string; // New: Base64 or URL of profile picture
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;

}

export interface Exercise {
  id: string; // Changed from video_id
  name: string; // Changed from title
  reps_or_time: string; // New field
  duration_sec: number; // Changed from durationSeconds
  video_url?: string; // New field
  category?: 'Core' | 'Mobilidade' | 'Força' | 'Flexibilidade'; // Changed from focus
  // Legacy optional for compatibility if needed, but better to enforce new structure
}

export interface DayPlan {
  day: number;
  total_duration: string;
  workout: Exercise[];
}

export interface WeekPlan {
  week: number;
  focus: string;
  days: DayPlan[];
}

export interface TrainingPlan {
  level: Level;
  goal: Goal;
  duration: string;
  sessions_per_week: Frequency;
  weeks: WeekPlan[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// Added WorkoutProgress interface to track completion status of workouts
export interface WorkoutProgress {
  isCompleted: boolean;
  completedAt?: number;
}

export interface WorkoutDetail {
  id: string; // journey day ID
  title: string;
  level: string;
  dayNumber: number;
  total_duration_min: number;
  exercises: Exercise[];
  video_url?: string; // Full workout video URL
  instructor?: string; // Instructor name
  focus_type?: 'core' | 'postura' | 'mobilidade'; // Primary focus of the workout
  image?: string; // Cover image for the workout
}

export interface TrainingFocus {
  core: number;
  postura: number;
  mobilidade: number;
  total_sessions_completed: number;
  last_updated: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
  actionUrl?: string;
}

export interface CompletedWorkout {
  day_number: number;
  date: string;
  duration: number;
  focus: 'core' | 'postura' | 'mobilidade';
  title?: string; // Optional: for display
  level?: string; // Optional: context
}

export interface Badges {
  first_workout: boolean;
  seven_days: boolean;
  posture_master: boolean;
  core_active: boolean;
  [key: string]: boolean;
}

export interface UserStats {
  completed_workouts: CompletedWorkout[];
  focus_progress: {
    core: number;
    postura: number;
    mobilidade: number;
  };
  badges: Badges;
}
