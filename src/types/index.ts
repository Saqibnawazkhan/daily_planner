export interface Task {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  isAllDay: boolean;
  typeId: string;
  description: string;
  location: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskType {
  id: string;
  name: string;
  color: string;
  bgColor: string;
  borderColor: string;
  isDefault: boolean;
}

export interface Settings {
  timeFormat: '12h' | '24h';
  weekStart: 'monday' | 'sunday';
  defaultTaskDuration: number; // minutes
  theme: 'light' | 'dark';
  showCompletedTasks: boolean;
}

export type ModalType =
  | 'none'
  | 'createTask'
  | 'editTask'
  | 'calendar'
  | 'description'
  | 'location'
  | 'settings';

export interface DateInfo {
  date: Date;
  dayNumber: number;
  dayName: string;
  isToday: boolean;
  isSelected: boolean;
}
