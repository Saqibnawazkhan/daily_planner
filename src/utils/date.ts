import { format, addDays, isToday } from 'date-fns';
import { DateInfo } from '../types';

export function formatDate(date: Date, formatStr: string): string {
  return format(date, formatStr);
}

export function getDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function parseTimeString(time: string): { hours: number; minutes: number } {
  const [hours, minutes] = time.split(':').map(Number);
  return { hours, minutes };
}

export function formatTime(time: string, use24Hour: boolean): string {
  const { hours, minutes } = parseTimeString(time);

  if (use24Hour) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  const period = hours >= 12 ? 'pm' : 'am';
  const displayHours = hours % 12 || 12;
  return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
}

export function getWeekDates(centerDate: Date): DateInfo[] {
  const dates: DateInfo[] = [];

  // Get 3 days before and 3 days after the center date (7 days total)
  for (let i = -3; i <= 3; i++) {
    const date = addDays(centerDate, i);
    dates.push({
      date,
      dayNumber: date.getDate(),
      dayName: format(date, 'EEE').substring(0, 2),
      isToday: isToday(date),
      isSelected: false,
    });
  }

  return dates;
}

export function getExtendedDates(centerDate: Date, daysCount: number = 7): DateInfo[] {
  const dates: DateInfo[] = [];
  const halfDays = Math.floor(daysCount / 2);

  for (let i = -halfDays; i <= halfDays; i++) {
    const date = addDays(centerDate, i);
    dates.push({
      date,
      dayNumber: date.getDate(),
      dayName: format(date, 'EEE').substring(0, 2),
      isToday: isToday(date),
      isSelected: false,
    });
  }

  return dates;
}

export function getTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 0; hour < 24; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
  }
  return slots;
}

export function getDisplayTimeSlots(): { time: string; label: string }[] {
  const slots: { time: string; label: string }[] = [];
  for (let hour = 6; hour <= 18; hour += 2) {
    const period = hour >= 12 ? 'am' : 'am';
    const displayHour = hour > 12 ? hour - 12 : hour;
    slots.push({
      time: `${hour.toString().padStart(2, '0')}:00`,
      label: `${displayHour.toString().padStart(2, '0')} ${period}`,
    });
  }
  return slots;
}

export function calculateTaskPosition(startTime: string, endTime: string): {
  top: number;
  height: number;
} {
  const { hours: startHours, minutes: startMinutes } = parseTimeString(startTime);
  const { hours: endHours, minutes: endMinutes } = parseTimeString(endTime);

  const startInMinutes = startHours * 60 + startMinutes;
  const endInMinutes = endHours * 60 + endMinutes;
  const durationInMinutes = endInMinutes - startInMinutes;

  // Each hour = 80px in the timeline
  const pixelsPerMinute = 80 / 60;

  return {
    top: startInMinutes * pixelsPerMinute,
    height: Math.max(durationInMinutes * pixelsPerMinute, 40), // Minimum height of 40px
  };
}

export function getDefaultEndTime(startTime: string, durationMinutes: number = 60): string {
  const { hours, minutes } = parseTimeString(startTime);
  const totalMinutes = hours * 60 + minutes + durationMinutes;
  const endHours = Math.floor(totalMinutes / 60) % 24;
  const endMinutes = totalMinutes % 60;
  return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
}
