import type { Exercise } from "@/types";

const commonsNote =
  "Seeded from Wikimedia Commons where each file must be checked for its page-level license and attribution before production use.";

export const exercises: Exercise[] = [
  {
    id: "bench-press",
    name: "Bench Press",
    muscleGroup: "Chest",
    equipment: "Barbell",
    difficulty: "intermediate",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Half_rack_resistance_exercise_workout.webm",
    thumbnail: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Set your eyes under the bar and keep shoulder blades pulled back.",
      "Lower the bar under control to mid-chest.",
      "Press up while keeping feet planted and wrists stacked."
    ],
    commonMistakes: ["Bouncing the bar", "Flaring elbows too wide", "Losing upper-back tightness"],
    alternatives: ["Dumbbell press", "Push-up", "Machine chest press"]
  },
  {
    id: "dumbbell-row",
    name: "One-arm Dumbbell Row",
    muscleGroup: "Back",
    equipment: "Dumbbell",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/How_to_do_a_T-Bar_Row_in_strength_training_workouts.webm",
    thumbnail: "https://images.unsplash.com/photo-1598971639058-a6c88443d760?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Brace one hand on a bench and keep your torso steady.",
      "Pull the elbow toward your hip.",
      "Pause briefly, then lower until your lat stretches."
    ],
    commonMistakes: ["Rotating the torso", "Shrugging the shoulder", "Using momentum"],
    alternatives: ["Cable row", "Resistance band row", "Chest-supported row"]
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    muscleGroup: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/18/Kettlebell_juggling_flow_by_Taco_Fleur.webm",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Hold the weight close to your chest.",
      "Sit between your hips while keeping knees tracking over toes.",
      "Drive through the whole foot to stand tall."
    ],
    commonMistakes: ["Heels lifting", "Knees collapsing inward", "Rounding the lower back"],
    alternatives: ["Bodyweight squat", "Leg press", "Box squat"]
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscleGroup: "Hamstrings",
    equipment: "Dumbbells",
    difficulty: "intermediate",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Half_rack_resistance_exercise_workout.webm",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Hold weights in front of thighs with soft knees.",
      "Push hips backward until hamstrings stretch.",
      "Stand by squeezing glutes, not leaning backward."
    ],
    commonMistakes: ["Squatting instead of hinging", "Rounding the back", "Letting weights drift forward"],
    alternatives: ["Hip thrust", "Cable pull-through", "Hamstring curl"]
  },
  {
    id: "shoulder-press",
    name: "Shoulder Press",
    muscleGroup: "Shoulders",
    equipment: "Dumbbells",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Half_rack_resistance_exercise_workout.webm",
    thumbnail: "https://images.unsplash.com/photo-1597076545399-91a3ff0e71b3?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Start with weights near shoulders and ribs stacked.",
      "Press overhead without arching your lower back.",
      "Lower under control to shoulder level."
    ],
    commonMistakes: ["Overarching", "Pressing too far forward", "Locking knees aggressively"],
    alternatives: ["Landmine press", "Pike push-up", "Machine shoulder press"]
  },
  {
    id: "burpee",
    name: "Burpee",
    muscleGroup: "Full body",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Burpee.webm",
    thumbnail: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Place hands on the floor and step or jump feet back.",
      "Keep the plank strong before returning feet forward.",
      "Stand tall or add a small jump if joints feel good."
    ],
    commonMistakes: ["Collapsing the lower back", "Rushing sloppy reps", "Landing hard on the knees"],
    alternatives: ["Squat thrust", "Incline burpee", "Mountain climber"]
  },
  {
    id: "walking",
    name: "Brisk Walking",
    muscleGroup: "Cardio",
    equipment: "None",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Fit_walking.webmhd.webm",
    thumbnail: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Walk tall with relaxed shoulders.",
      "Use a pace where talking is possible but effort is clear.",
      "Build duration gradually."
    ],
    commonMistakes: ["Starting too fast", "Ignoring foot pain", "Skipping hydration in heat"],
    alternatives: ["Stationary bike", "Elliptical", "Incline treadmill"]
  },
  {
    id: "push-up",
    name: "Push-up",
    muscleGroup: "Chest",
    equipment: "Bodyweight",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/59/CrossFit_Burpee.webm",
    thumbnail: "https://images.unsplash.com/photo-1598971639058-a6c88443d760?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Set hands slightly wider than shoulders.",
      "Lower chest and hips together.",
      "Press the floor away while keeping your body in one line."
    ],
    commonMistakes: ["Sagging hips", "Half reps", "Elbows flared straight out"],
    alternatives: ["Incline push-up", "Knee push-up", "Dumbbell press"]
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroup: "Back",
    equipment: "Cable machine",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/How_to_do_a_T-Bar_Row_in_strength_training_workouts.webm",
    thumbnail: "https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=900&q=80",
    videoSource: "Wikimedia Commons",
    licenseNote: commonsNote,
    instructions: [
      "Grip the bar and lean back slightly.",
      "Pull elbows down toward ribs.",
      "Return slowly until arms are long."
    ],
    commonMistakes: ["Pulling behind the neck", "Swinging the torso", "Shrugging the shoulders"],
    alternatives: ["Assisted pull-up", "Band pulldown", "Seated row"]
  },
  {
    id: "plank",
    name: "Plank",
    muscleGroup: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    videoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/59/CrossFit_Burpee.webm",
    thumbnail: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
    videoSource: "Seed placeholder",
    licenseNote: "Placeholder video demonstrates bodyweight movement category only. Replace with a verified plank clip before production.",
    instructions: [
      "Set elbows under shoulders.",
      "Squeeze glutes and keep ribs tucked.",
      "Breathe slowly while holding a straight line."
    ],
    commonMistakes: ["Hips too high", "Lower back sagging", "Holding breath"],
    alternatives: ["Dead bug", "Side plank", "Pallof press"]
  }
];

export const muscleGroups = Array.from(new Set(exercises.map((exercise) => exercise.muscleGroup)));
export const equipmentOptions = Array.from(new Set(exercises.map((exercise) => exercise.equipment)));
