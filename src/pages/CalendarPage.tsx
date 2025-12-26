import { useState } from 'react';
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
  isToday,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getDateString } from '../utils/date';

export function CalendarPage() {
  const { selectedDate, setSelectedDate, setCurrentPage, tasks } = useStore();
  const [currentMonth, setCurrentMonth] = useState(selectedDate);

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
    setCurrentPage('home');
  };

  const getTaskCountForDate = (date: Date) => {
    const dateStr = getDateString(date);
    return tasks.filter((task) => task.date === dateStr).length;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <p className="text-gray-500 text-sm font-medium">Calendar</p>
        <h1 className="text-2xl font-bold text-gray-800">
          {format(currentMonth, 'MMMM yyyy')}
        </h1>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button
          onClick={() => setCurrentMonth(new Date())}
          className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-xl transition-colors"
        >
          Today
        </button>
        <button
          onClick={handleNextMonth}
          className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 mb-4">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-gray-500 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => {
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isSelected = isSameDay(day, selectedDate);
            const isTodayDate = isToday(day);
            const isWeekendDay = isWeekend(day);
            const taskCount = getTaskCountForDate(day);

            return (
              <button
                key={day.toISOString()}
                onClick={() => handleDateSelect(day)}
                className={`aspect-square flex flex-col items-center justify-center rounded-xl text-sm transition-all relative ${
                  isSelected
                    ? 'bg-gradient-to-br from-red-500 to-pink-600 text-white font-medium shadow-lg'
                    : isTodayDate
                    ? 'bg-primary-100 text-primary-700 font-medium'
                    : isCurrentMonth
                    ? isWeekendDay
                      ? 'text-red-400 hover:bg-gray-100'
                      : 'text-gray-800 hover:bg-gray-100'
                    : 'text-gray-300'
                }`}
              >
                <span className="text-base">{format(day, 'd')}</span>
                {taskCount > 0 && isCurrentMonth && (
                  <div
                    className={`w-1.5 h-1.5 rounded-full mt-1 ${
                      isSelected ? 'bg-white' : 'bg-red-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Task Preview for Selected Date */}
      <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
        <h3 className="text-sm font-medium text-gray-500 mb-2">
          {format(selectedDate, 'EEEE, MMM d')}
        </h3>
        <p className="text-lg font-semibold text-gray-800">
          {getTaskCountForDate(selectedDate)} tasks scheduled
        </p>
      </div>
    </div>
  );
}
