import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWeekend,
} from 'date-fns';
import { useStore } from '../../store/useStore';

export function CalendarModal() {
  const { activeModal, setActiveModal, taskForm, setTaskForm } = useStore();
  const [currentMonth, setCurrentMonth] = useState(
    taskForm.date ? new Date(taskForm.date) : new Date()
  );
  const [selectedDate, setSelectedDate] = useState(
    taskForm.date ? new Date(taskForm.date) : new Date()
  );
  const [startTime, setStartTime] = useState(taskForm.startTime || '09:00');
  const [endTime, setEndTime] = useState(taskForm.endTime || '10:00');

  if (activeModal !== 'calendar') return null;

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleClose = () => {
    // Return to task modal
    if (taskForm.title !== undefined) {
      setActiveModal(taskForm.id ? 'editTask' : 'createTask');
    } else {
      setActiveModal('none');
    }
  };

  const handleSelect = () => {
    setTaskForm({
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime,
      endTime,
    });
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
          className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-md mx-auto animate-slide-up md:animate-fade-in shadow-modal"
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

          {/* Calendar Header */}
          <div className="flex items-center justify-between px-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="px-6">
            {/* Week Days Header */}
            <div className="grid grid-cols-7 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-gray-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((day) => {
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isSelected = isSameDay(day, selectedDate);
                const isWeekendDay = isWeekend(day);

                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => handleDateSelect(day)}
                    className={`aspect-square flex items-center justify-center rounded-full text-sm transition-all ${
                      isSelected
                        ? 'bg-primary-500 text-white font-medium'
                        : isCurrentMonth
                        ? isWeekendDay
                          ? 'text-red-400 hover:bg-gray-100'
                          : 'text-gray-800 hover:bg-gray-100'
                        : 'text-gray-300'
                    }`}
                  >
                    {format(day, 'd')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selection */}
          <div className="px-6 mt-8">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Select Button */}
          <div className="p-6">
            <button
              onClick={handleSelect}
              className="w-full bg-primary-400 hover:bg-primary-500 text-white py-4 rounded-2xl font-medium transition-colors"
            >
              Select
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
