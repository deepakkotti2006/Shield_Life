
export type AddictionType = 
  | 'Tobacco' 
  | 'Alcohol' 
  | 'Cannabis' 
  | 'Opioids' 
  | 'Prescription Drugs' 
  | 'Inhalants';

export type TaskCategory = 'Physical' | 'Mental' | 'Wellness' | 'Social' | 'Professional';

export interface UserDetails {
  name: string;
  age: number;
}

export interface RoutineItem {
  id: string;
  task: string;
  completed: boolean;
  category: TaskCategory;
  timeLabel?: string;
}

export interface TaskInstruction {
  title: string;
  steps: string[];
  tips: string[];
}

export interface NutritionalItem {
  name: string;
  benefit: string;
  example: string;
}

export interface Helpline {
  name: string;
  number: string;
  description: string;
  category: 'General' | 'Tobacco' | 'Mental Health';
}

export interface PreventionTip {
  id: number;
  text: string;
}

export type Mood = 'Great' | 'Good' | 'Neutral' | 'Struggling' | 'Difficult';
