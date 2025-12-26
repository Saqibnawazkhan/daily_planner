import { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { useStore } from '../../store/useStore';

export function LocationModal() {
  const { activeModal, setActiveModal, taskForm, setTaskForm } = useStore();
  const [location, setLocation] = useState(taskForm.location || '');

  if (activeModal !== 'location') return null;

  const handleClose = () => {
    // Return to task modal
    if (taskForm.title !== undefined) {
      setActiveModal(taskForm.id ? 'editTask' : 'createTask');
    } else {
      setActiveModal('none');
    }
  };

  const handleAdd = () => {
    setTaskForm({ location });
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
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Location</h2>

            {/* Location Input */}
            <div className="relative mb-6">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Add location"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
              />
            </div>

            {/* Map Placeholder */}
            <div className="flex-1 bg-gray-100 rounded-2xl overflow-hidden min-h-[250px] relative">
              {/* Simple map visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-gray-400 text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Map preview</p>
                  <p className="text-xs text-gray-400">Enter a location above</p>
                </div>
              </div>
              {/* Grid pattern to simulate map */}
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </div>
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
