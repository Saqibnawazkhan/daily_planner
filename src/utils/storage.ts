import { Task, TaskType, Settings } from '../types';

const STORAGE_KEYS = {
  TASKS: 'daily_planner_tasks',
  TASK_TYPES: 'daily_planner_task_types',
  SETTINGS: 'daily_planner_settings',
};

// Default task types matching the design
export const DEFAULT_TASK_TYPES: TaskType[] = [
  {
    id: 'work',
    name: 'Work',
    color: '#d97706',
    bgColor: '#fef3c7',
    borderColor: '#fcd34d',
    isDefault: true,
  },
  {
    id: 'meetings',
    name: 'Meetings',
    color: '#dc2626',
    bgColor: '#fee2e2',
    borderColor: '#fca5a5',
    isDefault: true,
  },
  {
    id: 'family',
    name: 'Family',
    color: '#be185d',
    bgColor: '#fce7f3',
    borderColor: '#f9a8d4',
    isDefault: true,
  },
  {
    id: 'me',
    name: 'Me',
    color: '#0284c7',
    bgColor: '#e0f2fe',
    borderColor: '#7dd3fc',
    isDefault: true,
  },
];

export const DEFAULT_SETTINGS: Settings = {
  timeFormat: '12h',
  weekStart: 'monday',
  defaultTaskDuration: 60,
  theme: 'light',
  showCompletedTasks: true,
};

// Tasks
export function getTasks(): Task[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
}

export function getTasksByDate(date: string): Task[] {
  const tasks = getTasks();
  return tasks
    .filter((task) => task.date === date)
    .sort((a, b) => {
      if (a.isAllDay && !b.isAllDay) return -1;
      if (!a.isAllDay && b.isAllDay) return 1;
      return a.startTime.localeCompare(b.startTime);
    });
}

export function addTask(task: Task): void {
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
}

export function updateTask(updatedTask: Task): void {
  const tasks = getTasks();
  const index = tasks.findIndex((t) => t.id === updatedTask.id);
  if (index !== -1) {
    tasks[index] = updatedTask;
    saveTasks(tasks);
  }
}

export function deleteTask(taskId: string): void {
  const tasks = getTasks();
  const filtered = tasks.filter((t) => t.id !== taskId);
  saveTasks(filtered);
}

// Task Types
export function getTaskTypes(): TaskType[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASK_TYPES);
    if (data) {
      return JSON.parse(data);
    }
    // Initialize with defaults
    saveTaskTypes(DEFAULT_TASK_TYPES);
    return DEFAULT_TASK_TYPES;
  } catch {
    return DEFAULT_TASK_TYPES;
  }
}

export function saveTaskTypes(types: TaskType[]): void {
  localStorage.setItem(STORAGE_KEYS.TASK_TYPES, JSON.stringify(types));
}

export function addTaskType(type: TaskType): void {
  const types = getTaskTypes();
  types.push(type);
  saveTaskTypes(types);
}

export function deleteTaskType(typeId: string): void {
  const types = getTaskTypes();
  const type = types.find((t) => t.id === typeId);
  if (type && !type.isDefault) {
    const filtered = types.filter((t) => t.id !== typeId);
    saveTaskTypes(filtered);
  }
}

// Settings
export function getSettings(): Settings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (data) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    }
    return DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}
