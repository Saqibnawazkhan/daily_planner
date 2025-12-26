import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Task, TaskType, Settings, ModalType } from '../types';
import {
  getTasks,
  saveTasks,
  getTaskTypes,
  saveTaskTypes,
  getSettings,
  saveSettings,
  DEFAULT_TASK_TYPES,
  DEFAULT_SETTINGS,
} from '../utils/storage';
import { getDateString, getDefaultEndTime } from '../utils/date';

interface AppState {
  // Data
  tasks: Task[];
  taskTypes: TaskType[];
  settings: Settings;

  // UI State
  selectedDate: Date;
  activeModal: ModalType;
  editingTask: Task | null;
  currentPage: 'home' | 'calendar' | 'settings' | 'profile';

  // Task form state (for create/edit modal)
  taskForm: Partial<Task>;

  // Actions
  initializeStore: () => void;
  setSelectedDate: (date: Date) => void;
  setActiveModal: (modal: ModalType) => void;
  setEditingTask: (task: Task | null) => void;
  setCurrentPage: (page: 'home' | 'calendar' | 'settings' | 'profile') => void;

  // Task form actions
  setTaskForm: (form: Partial<Task>) => void;
  resetTaskForm: () => void;

  // Task CRUD
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  toggleTaskComplete: (taskId: string) => void;

  // Task Types
  addTaskType: (type: Omit<TaskType, 'id' | 'isDefault'>) => void;
  deleteTaskType: (typeId: string) => void;

  // Settings
  updateSettings: (settings: Partial<Settings>) => void;

  // Computed
  getTasksForSelectedDate: () => Task[];
  getTaskTypeById: (id: string) => TaskType | undefined;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  tasks: [],
  taskTypes: DEFAULT_TASK_TYPES,
  settings: DEFAULT_SETTINGS,
  selectedDate: new Date(),
  activeModal: 'none',
  editingTask: null,
  currentPage: 'home',
  taskForm: {},

  // Initialize from localStorage
  initializeStore: () => {
    const tasks = getTasks();
    const taskTypes = getTaskTypes();
    const settings = getSettings();
    set({ tasks, taskTypes, settings });
  },

  // UI Actions
  setSelectedDate: (date) => set({ selectedDate: date }),

  setActiveModal: (modal) => {
    if (modal === 'createTask') {
      const { selectedDate, settings } = get();
      const now = new Date();
      const currentHour = now.getHours();
      const startTime = `${currentHour.toString().padStart(2, '0')}:00`;

      set({
        activeModal: modal,
        editingTask: null,
        taskForm: {
          title: '',
          date: getDateString(selectedDate),
          startTime,
          endTime: getDefaultEndTime(startTime, settings.defaultTaskDuration),
          isAllDay: false,
          typeId: 'work',
          description: '',
          location: '',
          isCompleted: false,
        },
      });
    } else {
      set({ activeModal: modal });
    }
  },

  setEditingTask: (task) => {
    if (task) {
      set({
        editingTask: task,
        activeModal: 'editTask',
        taskForm: { ...task },
      });
    } else {
      set({ editingTask: null });
    }
  },

  setCurrentPage: (page) => set({ currentPage: page }),

  // Task Form
  setTaskForm: (form) =>
    set((state) => ({
      taskForm: { ...state.taskForm, ...form },
    })),

  resetTaskForm: () => set({ taskForm: {} }),

  // Task CRUD
  addTask: (taskData) => {
    const newTask: Task = {
      ...taskData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Task;

    set((state) => {
      const updatedTasks = [...state.tasks, newTask];
      saveTasks(updatedTasks);
      return { tasks: updatedTasks, activeModal: 'none', taskForm: {} };
    });
  },

  updateTask: (updatedTask) => {
    const task = {
      ...updatedTask,
      updatedAt: new Date().toISOString(),
    };

    set((state) => {
      const updatedTasks = state.tasks.map((t) =>
        t.id === task.id ? task : t
      );
      saveTasks(updatedTasks);
      return { tasks: updatedTasks, activeModal: 'none', editingTask: null, taskForm: {} };
    });
  },

  deleteTask: (taskId) => {
    set((state) => {
      const updatedTasks = state.tasks.filter((t) => t.id !== taskId);
      saveTasks(updatedTasks);
      return { tasks: updatedTasks, activeModal: 'none', editingTask: null };
    });
  },

  toggleTaskComplete: (taskId) => {
    set((state) => {
      const updatedTasks = state.tasks.map((t) =>
        t.id === taskId
          ? { ...t, isCompleted: !t.isCompleted, updatedAt: new Date().toISOString() }
          : t
      );
      saveTasks(updatedTasks);
      return { tasks: updatedTasks };
    });
  },

  // Task Types
  addTaskType: (typeData) => {
    const newType: TaskType = {
      ...typeData,
      id: uuidv4(),
      isDefault: false,
    };

    set((state) => {
      const updatedTypes = [...state.taskTypes, newType];
      saveTaskTypes(updatedTypes);
      return { taskTypes: updatedTypes };
    });
  },

  deleteTaskType: (typeId) => {
    set((state) => {
      const type = state.taskTypes.find((t) => t.id === typeId);
      if (type && !type.isDefault) {
        const updatedTypes = state.taskTypes.filter((t) => t.id !== typeId);
        saveTaskTypes(updatedTypes);
        return { taskTypes: updatedTypes };
      }
      return state;
    });
  },

  // Settings
  updateSettings: (newSettings) => {
    set((state) => {
      const updatedSettings = { ...state.settings, ...newSettings };
      saveSettings(updatedSettings);
      return { settings: updatedSettings };
    });
  },

  // Computed
  getTasksForSelectedDate: () => {
    const { tasks, selectedDate, settings } = get();
    const dateStr = getDateString(selectedDate);

    return tasks
      .filter((task) => {
        if (task.date !== dateStr) return false;
        if (!settings.showCompletedTasks && task.isCompleted) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.isAllDay && !b.isAllDay) return -1;
        if (!a.isAllDay && b.isAllDay) return 1;
        return a.startTime.localeCompare(b.startTime);
      });
  },

  getTaskTypeById: (id) => {
    const { taskTypes } = get();
    return taskTypes.find((t) => t.id === id);
  },
}));
