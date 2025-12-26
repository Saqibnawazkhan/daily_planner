import { X, Clock, FileText, MapPin, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Task } from '../../types';

export function TaskModal() {
  const {
    activeModal,
    setActiveModal,
    taskForm,
    setTaskForm,
    taskTypes,
    addTask,
    updateTask,
    deleteTask,
    editingTask,
  } = useStore();

  const isEditing = activeModal === 'editTask';
  const isOpen = activeModal === 'createTask' || activeModal === 'editTask';

  if (!isOpen) return null;

  const handleClose = () => {
    setActiveModal('none');
  };

  const handleSubmit = () => {
    if (!taskForm.title?.trim()) {
      alert('Please enter a task title');
      return;
    }

    if (taskForm.startTime && taskForm.endTime && !taskForm.isAllDay) {
      if (taskForm.startTime >= taskForm.endTime) {
        alert('End time must be after start time');
        return;
      }
    }

    if (isEditing && editingTask) {
      updateTask({
        ...editingTask,
        ...taskForm,
      } as Task);
    } else {
      addTask({
        title: taskForm.title || '',
        date: taskForm.date || '',
        startTime: taskForm.startTime || '09:00',
        endTime: taskForm.endTime || '10:00',
        isAllDay: taskForm.isAllDay || false,
        typeId: taskForm.typeId || 'work',
        description: taskForm.description || '',
        location: taskForm.location || '',
        isCompleted: false,
      });
    }
  };

  const handleDelete = () => {
    if (editingTask && confirm('Are you sure you want to delete this task?')) {
      deleteTask(editingTask.id);
    }
  };

  const openCalendarModal = () => {
    setActiveModal('calendar');
  };

  const openDescriptionModal = () => {
    setActiveModal('description');
  };

  const openLocationModal = () => {
    setActiveModal('location');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-50 modal-backdrop"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center z-50">
        <div
          className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-md mx-auto animate-slide-up md:animate-fade-in shadow-modal max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">
              {isEditing ? 'Edit task' : 'Create new task'}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={taskForm.title || ''}
                onChange={(e) => setTaskForm({ title: e.target.value })}
                placeholder="Type title"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
              />
            </div>

            {/* Task Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task type
              </label>
              <div className="flex flex-wrap gap-2">
                {taskTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setTaskForm({ typeId: type.id })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      taskForm.typeId === type.id
                        ? 'ring-2 ring-offset-2'
                        : 'hover:opacity-80'
                    }`}
                    style={{
                      backgroundColor: type.bgColor,
                      color: type.color,
                      borderColor: type.borderColor,
                      ...(taskForm.typeId === type.id && {
                        ringColor: type.color,
                      }),
                    }}
                  >
                    {type.name}
                  </button>
                ))}
                <button
                  className="px-3 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
                  onClick={() => {
                    const name = prompt('Enter new task type name:');
                    if (name) {
                      // Generate a random color
                      const colors = [
                        { color: '#059669', bgColor: '#d1fae5', borderColor: '#6ee7b7' },
                        { color: '#7c3aed', bgColor: '#ede9fe', borderColor: '#c4b5fd' },
                        { color: '#ea580c', bgColor: '#ffedd5', borderColor: '#fdba74' },
                      ];
                      const randomColor = colors[Math.floor(Math.random() * colors.length)];
                      useStore.getState().addTaskType({
                        name,
                        ...randomColor,
                      });
                    }
                  }}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Total Detail Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Detail
              </label>
              <div className="space-y-3">
                {/* Time */}
                <button
                  onClick={openCalendarModal}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                >
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-500">
                    {taskForm.isAllDay
                      ? 'All day'
                      : taskForm.startTime && taskForm.endTime
                      ? `${taskForm.startTime} - ${taskForm.endTime}`
                      : 'Add time'}
                  </span>
                </button>

                {/* Description */}
                <button
                  onClick={openDescriptionModal}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                >
                  <FileText className="w-5 h-5 text-gray-400" />
                  <span className={taskForm.description ? 'text-gray-800' : 'text-gray-500'}>
                    {taskForm.description || 'Add description'}
                  </span>
                </button>

                {/* Location */}
                <button
                  onClick={openLocationModal}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                >
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className={taskForm.location ? 'text-gray-800' : 'text-gray-500'}>
                    {taskForm.location || 'Add location'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 pt-0 space-y-3">
            <button
              onClick={handleSubmit}
              className="w-full flex items-center justify-center gap-2 bg-red-400 hover:bg-red-500 text-white py-4 rounded-2xl font-medium transition-colors"
            >
              <span>{isEditing ? 'Update' : 'Add'}</span>
              <Plus className="w-5 h-5" />
            </button>

            {isEditing && (
              <button
                onClick={handleDelete}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-2xl font-medium transition-colors"
              >
                <Trash2 className="w-5 h-5" />
                <span>Delete task</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
