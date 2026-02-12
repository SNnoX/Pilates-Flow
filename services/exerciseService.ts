
import { Exercise, WorkoutDetail } from '../types';

// Exercise Database
const EXERCISES_DB = {
    Iniciante: [
        { name: 'Respiración Diafragmática', category: 'Core', default_sec: 60, unit: '60 seg' },
        { name: 'Puente de Cadera', category: 'Fuerza', default_sec: 45, unit: '12 reps' },
        { name: 'Estiramiento de Columna', category: 'Movilidad', default_sec: 45, unit: '45 seg' },
        { name: 'Movilidad de Cadera', category: 'Movilidad', default_sec: 45, unit: '10 reps c/u' },
        { name: 'Elevación de Brazos', category: 'Movilidad', default_sec: 40, unit: '15 reps' },
        { name: 'Estiramiento Lateral', category: 'Flexibilidad', default_sec: 40, unit: '30 seg c/u' },
        { name: 'Gato-Vaca', category: 'Movilidad', default_sec: 60, unit: '60 seg' },
        { name: 'Perro de Caza (Bird-Dog)', category: 'Core', default_sec: 45, unit: '30 seg c/u' }
    ],
    Intermediario: [
        { name: 'The Hundred (Simplificado)', category: 'Core', default_sec: 60, unit: '100 pulsos' },
        { name: 'Roll Up', category: 'Core', default_sec: 60, unit: '8 reps' },
        { name: 'Puente con Elevación', category: 'Fuerza', default_sec: 50, unit: '10 reps c/u' },
        { name: 'Plancha con Rodillas', category: 'Core', default_sec: 45, unit: '45 seg' },
        { name: 'Abdominal Pilates', category: 'Core', default_sec: 50, unit: '15 reps' },
        { name: 'Estiramiento de Columna', category: 'Flexibilidad', default_sec: 50, unit: '50 seg' },
        { name: 'Rolling Like a Ball', category: 'Core', default_sec: 45, unit: '10 reps' },
        { name: 'Estiramiento de Una Pierna', category: 'Core', default_sec: 50, unit: '10 reps c/u' }
    ],
    Avancado: [
        { name: 'The Hundred Completo', category: 'Core', default_sec: 60, unit: '100 pulsos' },
        { name: 'Roll Over', category: 'Core', default_sec: 60, unit: '8 reps' },
        { name: 'Teaser', category: 'Fuerza', default_sec: 60, unit: '8 reps' },
        { name: 'Plancha Completa', category: 'Fuerza', default_sec: 60, unit: '60 seg' },
        { name: 'Swimming', category: 'Fuerza', default_sec: 50, unit: '50 seg' },
        { name: 'Estiramiento de Doble Pierna', category: 'Core', default_sec: 50, unit: '12 reps' },
        { name: 'Leg Pull Front', category: 'Fuerza', default_sec: 50, unit: '10 reps' },
        { name: 'Corkscrew', category: 'Core', default_sec: 60, unit: '8 reps' }
    ]
};

const BEGINNER_VIDEOS: Record<number, string> = {
    1: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670103/aula_1_sesudf.mp4',
    2: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770676903/aula_2_guedcs.mp4',
    3: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670132/aula_3_srtnws.mp4',
    4: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670125/aula_4_1_td0dd0.mp4',
    5: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670157/aula_5_deg5rx.mp4',
    6: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670808/aula_6_syfyca.mp4',
    7: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670820/aula_7_2_jpor7z.mp4',
    8: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670828/aula_8_o2aicp.mp4',
    9: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770672654/aula_9_sqykix.mp4',
    10: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770673731/aula_10_f3bavf.mp4',
    11: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670132/aula_3_srtnws.mp4',
    12: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670808/aula_6_syfyca.mp4',
    13: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770676903/aula_2_guedcs.mp4',
    14: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670828/aula_8_o2aicp.mp4',
    15: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670157/aula_5_deg5rx.mp4',
    16: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670103/aula_1_sesudf.mp4',
    17: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670820/aula_7_2_jpor7z.mp4',
    18: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670125/aula_4_1_td0dd0.mp4',
    19: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770672654/aula_9_sqykix.mp4',
    20: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770673731/aula_10_f3bavf.mp4',
    21: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670808/aula_6_syfyca.mp4',
    22: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670132/aula_3_srtnws.mp4',
    23: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670828/aula_8_o2aicp.mp4',
    24: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770676903/aula_2_guedcs.mp4',
    25: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670157/aula_5_deg5rx.mp4',
    26: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670820/aula_7_2_jpor7z.mp4',
    27: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670103/aula_1_sesudf.mp4',
    28: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770672654/aula_9_sqykix.mp4',
    29: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770670125/aula_4_1_td0dd0.mp4',
    30: 'https://res.cloudinary.com/dktwdxeqb/video/upload/q_auto,f_auto/v1770673731/aula_10_f3bavf.mp4',
};

const ADVANCED_VIDEOS: Record<number, string> = {
    1: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/1_1_gjc5vx.mp4',
    2: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855977/2_1_ff7ibq.mp4',
    3: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855968/3_1_c31och.mp4',
    4: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855961/4_1_hmcrk7.mp4',
    5: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855958/5_1_lcz1ka.mp4',
    6: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855964/6_1_zmuj9x.mp4',
    7: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/7_1_acyr3y.mp4',
    8: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855976/8_1_pbwq9k.mp4',
    9: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855970/9_ohki32.mp4',
    10: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855980/10_tqzmdb.mp4',
    11: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855958/5_1_lcz1ka.mp4',
    12: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855976/8_1_pbwq9k.mp4',
    13: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855977/2_1_ff7ibq.mp4',
    14: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855970/9_ohki32.mp4',
    15: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855964/6_1_zmuj9x.mp4',
    16: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855980/10_tqzmdb.mp4',
    17: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855968/3_1_c31och.mp4',
    18: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/7_1_acyr3y.mp4',
    19: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855961/4_1_hmcrk7.mp4',
    20: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/1_1_gjc5vx.mp4',
    21: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855976/8_1_pbwq9k.mp4',
    22: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855964/6_1_zmuj9x.mp4',
    23: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855970/9_ohki32.mp4',
    24: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855958/5_1_lcz1ka.mp4',
    25: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855980/10_tqzmdb.mp4',
    26: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/7_1_acyr3y.mp4',
    27: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855968/3_1_c31och.mp4',
    28: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855977/2_1_ff7ibq.mp4',
    29: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855961/4_1_hmcrk7.mp4',
    30: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770855969/1_1_gjc5vx.mp4',
};

const INTERMEDIATE_VIDEOS: Record<number, string> = {
    1: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856221/1_1_th4kw0.mp4',
    2: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856227/2_1_bbusj4.mp4',
    3: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856236/3_1_lpsup7.mp4',
    4: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856231/4_1_k9gxfw.mp4',
    5: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856246/5_xsyai6.mp4',
    6: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856229/6_1_udsk5x.mp4',
    7: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856228/7_1_kcm5yq.mp4',
    8: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856240/8_1_nogfsq.mp4',
    9: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856254/9_zqpxwq.mp4',
    10: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856221/1_1_th4kw0.mp4',
    11: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856227/2_1_bbusj4.mp4',
    12: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856236/3_1_lpsup7.mp4',
    13: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856231/4_1_k9gxfw.mp4',
    14: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856246/5_xsyai6.mp4',
    15: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856229/6_1_udsk5x.mp4',
    16: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856228/7_1_kcm5yq.mp4',
    17: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856240/8_1_nogfsq.mp4',
    18: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856254/9_zqpxwq.mp4',
    19: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856221/1_1_th4kw0.mp4',
    20: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856227/2_1_bbusj4.mp4',
    21: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856236/3_1_lpsup7.mp4',
    22: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856231/4_1_k9gxfw.mp4',
    23: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856246/5_xsyai6.mp4',
    24: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856229/6_1_udsk5x.mp4',
    25: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856228/7_1_kcm5yq.mp4',
    26: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856240/8_1_nogfsq.mp4',
    27: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856254/9_zqpxwq.mp4',
    28: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856221/1_1_th4kw0.mp4',
    29: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856227/2_1_bbusj4.mp4',
    30: 'https://res.cloudinary.com/dktwdxeqb/video/upload/v1770856236/3_1_lpsup7.mp4',
};

export const exerciseService = {
    generateWorkout: (dayVal: number, level: 'Iniciante' | 'Intermediario' | 'Avancado'): WorkoutDetail => {
        const day = (!dayVal || isNaN(dayVal)) ? 1 : dayVal;

        // 1. Calculate Target Duration based on Journey Logic (Linear Progression)
        let minDuration = 6;
        let maxDuration = 11;

        if (level === 'Intermediario') {
            minDuration = 7;
            maxDuration = 16;
        } else if (level === 'Avancado') {
            minDuration = 11;
            maxDuration = 20;
        }

        // Linear formulas:
        // Duration = min + ( (max - min) / 29 ) * (day - 1)
        const increment = (maxDuration - minDuration) / 29;
        const targetDurationMin = minDuration + (increment * (day - 1));
        const targetDurationSec = targetDurationMin * 60;

        // 2. Select Exercises
        const safeLevel = EXERCISES_DB[level] ? level : 'Iniciante';
        const pool = EXERCISES_DB[safeLevel];
        // Rotate exercises based on day to vary content, but keep core structure
        // Simple shuffle seeded by day?
        const exercises: Exercise[] = [];
        let currentTotalSec = 0;
        let index = (day - 1) % pool.length; // Start index

        // Simple loop to fill time
        // We prioritize unique exercises first
        const usedNames = new Set<string>();

        while (currentTotalSec < targetDurationSec) {
            const template = pool[index % pool.length];

            // Avoid duplicate exact exercises if possible, unless we run out
            if (usedNames.has(template.name) && usedNames.size < pool.length) {
                index++;
                continue;
            }

            // slightly vary duration based on day intensity? For now, static defaults.
            const exercise: Exercise = {
                id: `ex_${day}_${exercises.length}`,
                name: template.name,
                category: template.category as any,
                reps_or_time: template.unit,
                duration_sec: template.default_sec,
                video_url: 'https://www.youtube.com/embed/placeholder' // Future: Real URLs
            };

            exercises.push(exercise);
            currentTotalSec += exercise.duration_sec + 15; // +15s transition buffer
            usedNames.add(template.name);
            index++;
        }

        // Determine Video URL
        let videoUrl = `/video${day}.mp4`; // Default Fallback

        if (level === 'Iniciante' && BEGINNER_VIDEOS[day]) {
            videoUrl = BEGINNER_VIDEOS[day];
        } else if (level === 'Intermediario' && INTERMEDIATE_VIDEOS[day]) {
            videoUrl = INTERMEDIATE_VIDEOS[day];
        } else if (level === 'Avancado' && ADVANCED_VIDEOS[day]) {
            videoUrl = ADVANCED_VIDEOS[day];
        }

        return {
            id: `journey_${level}_${day}`,
            dayNumber: day,
            level: ({ 'Iniciante': 'Principiante', 'Intermediario': 'Intermedio', 'Avancado': 'Avanzado' }[level] || level),
            title: `Día ${day} - Entrenamiento`, // User req format
            total_duration_min: parseFloat(targetDurationMin.toFixed(1)),
            exercises: exercises,
            video_url: videoUrl,
            instructor: 'Sarah Miller',
            focus_type: (['core', 'postura', 'mobilidade'] as const)[(day - 1) % 3],
            image: `/day${day}.jpg` // Dynamic image path
        };

    },

    getExerciseImage: (category?: string) => {
        switch (category) {
            case 'Core': return 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80';
            case 'Fuerza': return 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80';
            case 'Flexibilidad': return 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80';
            default: return 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80';
        }
    }
};
