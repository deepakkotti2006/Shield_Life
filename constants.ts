
import { Helpline, PreventionTip, AddictionType, RoutineItem, TaskCategory, TaskInstruction, NutritionalItem } from './types';

export const HELPLINES: Helpline[] = [
  {
    name: "National Toll-Free Drug De-addiction Helpline",
    number: "1800-11-0031",
    description: "24×7 counselling and support for alcohol and drug addiction, including family guidance.",
    category: 'General'
  },
  {
    name: "Nasha Mukt Bharat Abhiyaan",
    number: "14446",
    description: "Primary counselling and immediate assistance for addiction-related problems across India.",
    category: 'General'
  },
  {
    name: "MANAS Helpline",
    number: "1933",
    description: "24×7 helpline to report drug-related activities and receive information about support services.",
    category: 'General'
  },
  {
    name: "National Tobacco Quitline Services",
    number: "1800-11-2356",
    description: "Support for quitting tobacco and nicotine addiction.",
    category: 'Tobacco'
  },
  {
    name: "KIRAN Mental Health Helpline",
    number: "1800-599-0019",
    description: "24×7 mental health support for stress, anxiety, depression, and addiction-related issues.",
    category: 'Mental Health'
  }
];

export const PREVENTION_TIPS: PreventionTip[] = [
  { id: 1, text: "Get the right knowledge about drugs" },
  { id: 2, text: "Choose the right friends" },
  { id: 3, text: "Develop strong life skills" },
  { id: 4, text: "Manage stress in healthy ways" },
  { id: 5, text: "Stay busy and goal-oriented" },
  { id: 6, text: "Maintain strong family connection" },
  { id: 7, text: "Avoid curiosity and peer pressure" },
  { id: 8, text: "Follow a healthy lifestyle" },
  { id: 9, text: "Seek help early" },
  { id: 10, text: "Believe in self-respect and purpose" }
];

export const ALCOHOL_ALTERNATIVES: NutritionalItem[] = [
  {
    name: "Fresh Fruits (Natural Sugars)",
    benefit: "Stabilizes blood sugar to reduce 'sugar crash' cravings often confused with alcohol urges.",
    example: "Apples, Berries, Oranges"
  },
  {
    name: "Complex Carbohydrates",
    benefit: "Provides sustained energy and helps increase serotonin levels naturally.",
    example: "Oats, Quinoa, Brown Rice, Sweet Potatoes"
  },
  {
    name: "B-Vitamin Rich Foods",
    benefit: "Alcohol severely depletes B-vitamins; replenishing them improves mood and energy.",
    example: "Leafy Greens, Eggs, Legumes, Fortified Cereals"
  },
  {
    name: "Protein with L-Glutamine",
    benefit: "L-Glutamine amino acid helps reduce sugar and alcohol cravings by supporting brain fuel.",
    example: "Chicken, Beef, Spinach, Parsley, Beans"
  },
  {
    name: "Hydrating Calming Fluids",
    benefit: "Calms the central nervous system without the depressant effects of alcohol.",
    example: "Chamomile Tea, Sparkling Water with Lemon, Coconut Water"
  }
];

export const TASK_INSTRUCTIONS: Record<string, TaskInstruction> = {
  "Morning Yoga": {
    title: "Therapeutic Morning Yoga Protocol",
    steps: [
      "Find a quiet space and sit in Sukhasana (Easy Pose) for 2 minutes, focusing on deep nasal breathing.",
      "Perform 5 rounds of Marjaryasana (Cat-Cow) to wake up the spine and release physical tension.",
      "Hold Adho Mukha Svanasana (Downward-Facing Dog) for 5 breaths to calm the nervous system.",
      "Transition to Balasana (Child's Pose) for 1 minute, affirming: 'I am safe and in control.'",
      "End with 3 minutes of Savasana (Corpse Pose) to integrate the morning energy."
    ],
    tips: [
      "Keep movements slow and deliberate.",
      "Do not push past physical pain; focus on the breath.",
      "Morning movement helps regulate cortisol levels naturally."
    ]
  },
  "Breathing exercise": {
    title: "4-7-8 Relaxation Breath",
    steps: [
      "Exhale completely through your mouth, making a whoosh sound.",
      "Close your mouth and inhale quietly through your nose to a count of 4.",
      "Hold your breath for a count of 7.",
      "Exhale completely through your mouth, making a whoosh sound to a count of 8."
    ],
    tips: [
      "Keep the tip of your tongue against the ridge behind your upper teeth.",
      "Practice 4 cycles twice a day initially."
    ]
  },
  "Guided meditation": {
    title: "Mindfulness Recovery Meditation",
    steps: [
      "Find a comfortable seated position with a straight back.",
      "Observe thoughts without judgment as they arise and pass like clouds.",
      "Gently return focus to the sensation of breath whenever the mind wanders.",
      "Focus on the mantra: 'This moment is enough, I am enough.'"
    ],
    tips: [
      "Start with just 5 minutes and gradually increase.",
      "Use headphones to minimize external distractions."
    ]
  },
  "Reflection Journal": {
    title: "Daily Cognitive Reflection",
    steps: [
      "Write down the strongest trigger you felt today and how you navigated it.",
      "List three small victories or things you are grateful for.",
      "Set one specific, achievable intention for tomorrow.",
      "Identify one person you can reach out to if cravings become intense."
    ],
    tips: [
      "Be brutally honest with yourself.",
      "Use physical paper if possible to engage the motor cortex."
    ]
  }
};

export const RAW_ROUTINES: Record<AddictionType, Array<{task: string, cat: TaskCategory}>> = {
  "Tobacco": [
    { task: "Breathing exercise", cat: "Wellness" },
    { task: "Physical exercise", cat: "Physical" },
    { task: "Study / work session", cat: "Professional" },
    { task: "Nutritious breakfast", cat: "Wellness" },
    { task: "Skill development", cat: "Mental" },
    { task: "Family conversation", cat: "Social" },
    { task: "Guided meditation", cat: "Mental" },
    { task: "Evening wind-down", cat: "Wellness" }
  ],
  "Alcohol": [
    { task: "Morning Yoga", cat: "Physical" },
    { task: "Self-care routine", cat: "Wellness" },
    { task: "Work block 1", cat: "Professional" },
    { task: "Reflection Journal", cat: "Mental" },
    { task: "HIIT Session", cat: "Physical" },
    { task: "Call a support buddy", cat: "Social" },
    { task: "Breathwork", cat: "Wellness" },
    { task: "Gratitude list", cat: "Mental" }
  ],
  "Cannabis": [
    { task: "Nature walk", cat: "Physical" },
    { task: "Cognitive puzzles", cat: "Mental" },
    { task: "Academic work", cat: "Professional" },
    { task: "Music/Creative art", cat: "Wellness" },
    { task: "Mindful eating", cat: "Wellness" },
    { task: "Evening meditation", cat: "Mental" }
  ],
  "Opioids": [
    { task: "Medical check-in", cat: "Wellness" },
    { task: "Light mobility", cat: "Physical" },
    { task: "Structured mealtime", cat: "Wellness" },
    { task: "Hydration tracking", cat: "Wellness" },
    { task: "Group Therapy session", cat: "Social" },
    { task: "Rest & recovery", cat: "Physical" },
    { task: "Inner child work", cat: "Mental" },
    { task: "Strict sleep routine", cat: "Wellness" }
  ],
  "Prescription Drugs": [
    { task: "Doctor-led protocol", cat: "Wellness" },
    { task: "Walking meditation", cat: "Mental" },
    { task: "Deep work session", cat: "Professional" },
    { task: "Conflict resolution study", cat: "Mental" },
    { task: "Wholesome cooking", cat: "Wellness" },
    { task: "Quality family time", cat: "Social" },
    { task: "Autogenic training", cat: "Mental" }
  ],
  "Inhalants": [
    { task: "Outdoor movement", cat: "Physical" },
    { task: "Classroom/Office focus", cat: "Professional" },
    { task: "New hobby practice", cat: "Mental" },
    { task: "Team sports/Games", cat: "Social" },
    { task: "Supervised interaction", cat: "Social" },
    { task: "Motivational podcast", cat: "Mental" },
    { task: "Evening stretching", cat: "Physical" }
  ]
};
