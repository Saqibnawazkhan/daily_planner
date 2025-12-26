import { useRef, useEffect } from 'react';
import { isSameDay } from 'date-fns';
import { useStore } from '../../store/useStore';
import { getExtendedDates } from '../../utils/date';

export function DateSelector() {
  const { selectedDate, setSelectedDate } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Generate dates around selected date
  const dates = getExtendedDates(selectedDate, 7);

  // Scroll to center on mount and when selected date changes
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const selectedElement = container.querySelector('[data-selected="true"]');
      if (selectedElement) {
        const containerWidth = container.offsetWidth;
        const elementLeft = (selectedElement as HTMLElement).offsetLeft;
        const elementWidth = (selectedElement as HTMLElement).offsetWidth;
        const scrollPosition = elementLeft - containerWidth / 2 + elementWidth / 2;
        container.scrollTo({ left: scrollPosition, behavior: 'smooth' });
      }
    }
  }, [selectedDate]);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <div className="mb-6">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-2 px-1"
      >
        {dates.map((dateInfo) => {
          const isSelected = isSameDay(dateInfo.date, selectedDate);
          return (
            <button
              key={dateInfo.date.toISOString()}
              data-selected={isSelected}
              onClick={() => handleDateClick(dateInfo.date)}
              className={`flex-shrink-0 flex flex-col items-center justify-center w-12 h-16 rounded-2xl transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-lg scale-105'
                  : dateInfo.isToday
                  ? 'bg-gray-100 text-gray-800'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg font-bold">{dateInfo.dayNumber}</span>
              <span className={`text-xs ${isSelected ? 'text-white/90' : 'text-gray-500'}`}>
                {dateInfo.dayName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
