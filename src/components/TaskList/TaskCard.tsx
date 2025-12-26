import { MoreHorizontal, Check } from 'lucide-react';
import { useState } from 'react';
import { Task } from '../../types';
import { useStore } from '../../store/useStore';
import { formatTime } from '../../utils/date';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { setEditingTask, toggleTaskComplete, deleteTask, getTaskTypeById, settings } = useStore();
  const [showMenu, setShowMenu] = useState(false);

  const taskType = getTaskTypeById(task.typeId);

  const handleClick = () => {
    setEditingTask(task);
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTaskComplete(task.id);
    setShowMenu(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
    setShowMenu(false);
  };

  const timeDisplay = task.isAllDay
    ? 'All day'
    : `${formatTime(task.startTime, settings.timeFormat === '24h')} - ${formatTime(task.endTime, settings.timeFormat === '24h')}`;

  return (
    <div
      onClick={handleClick}
      className={`task-card relative rounded-2xl p-4 cursor-pointer border-l-4 ${
        task.isCompleted ? 'opacity-50' : ''
      }`}
      style={{
        backgroundColor: taskType?.bgColor || '#f3f4f6',
        borderLeftColor: taskType?.borderColor || '#d1d5db',
      }}
    >
      {/* Task Type Badge */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-2"
        style={{
          backgroundColor: `${taskType?.borderColor}40` || '#e5e7eb',
          color: taskType?.color || '#6b7280',
        }}
      >
        {taskType?.name || 'Task'}
      </div>

      {/* Task Title */}
      <h3
        className={`font-semibold text-gray-800 mb-1 ${
          task.isCompleted ? 'line-through' : ''
        }`}
      >
        {task.title}
      </h3>

      {/* Task Time */}
      <p className="text-sm text-gray-500">{timeDisplay}</p>

      {/* Menu Button */}
      <button
        onClick={handleMenuClick}
        className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 transition-colors"
      >
        <MoreHorizontal className="w-5 h-5 text-gray-400" />
      </button>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(false);
            }}
          />
          <div className="absolute top-12 right-4 bg-white rounded-xl shadow-lg py-2 z-50 min-w-[140px] animate-fade-in">
            <button
              onClick={handleComplete}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              {task.isCompleted ? 'Mark incomplete' : 'Mark complete'}
            </button>
            <button
              onClick={handleDelete}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
            >
              Delete task
            </button>
          </div>
        </>
      )}

      {/* Completed Checkmark */}
      {task.isCompleted && (
        <div className="absolute top-4 left-4 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
}
