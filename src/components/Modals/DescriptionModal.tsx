import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../store/useStore';

export function DescriptionModal() {
  const { activeModal, setActiveModal, taskForm, setTaskForm } = useStore();
  const [description, setDescription] = useState(taskForm.description || '');

  if (activeModal !== 'description') return null;

  const handleClose = () => {
    // Return to task modal
    if (taskForm.title !== undefined) {
      setActiveModal(taskForm.id ? 'editTask' : 'createTask');
    } else {
      setActiveModal('none');
    }
  };

  const handleAdd = () => {
    setTaskForm({ description });
    // Return to task modal
    if (taskForm.title !== undefined) {
      setActiveModal(taskForm.id ? 'editTask' : 'createTask');
    } else {
      setActiveModal('none');
    }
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
          className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-md mx-auto animate-slide-up md:animate-fade-in shadow-modal h-[70vh] md:h-auto flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="flex justify-start p-4">
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 px-6 flex flex-col">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Description</h2>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description..."
              className="flex-1 w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none min-h-[200px]"
            />
          </div>

          {/* Add Button */}
          <div className="p-6">
            <button
              onClick={handleAdd}
              className="w-full bg-primary-400 hover:bg-primary-500 text-white py-4 rounded-2xl font-medium transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
