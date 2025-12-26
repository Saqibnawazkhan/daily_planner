import { useStore } from '../../store/useStore';
import { TaskCard } from './TaskCard';
import { formatTime } from '../../utils/date';

export function TaskTimeline() {
  const { getTasksForSelectedDate, settings } = useStore();
  const tasks = getTasksForSelectedDate();

  // Time slots to display (6am to 6pm for a clean view)
  const timeSlots = [
    '08:00', '10:00', '12:00', '14:00', '16:00'
  ];

  // Group tasks by their hour for display
  const getTasksNearTime = (time: string) => {
    const [hour] = time.split(':').map(Number);
    return tasks.filter((task) => {
      if (task.isAllDay) return false;
      const [taskHour] = task.startTime.split(':').map(Number);
      return taskHour >= hour && taskHour < hour + 2;
    });
  };

  const allDayTasks = tasks.filter((task) => task.isAllDay);

  if (tasks.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-12 text-gray-500">
        <div className="w-24 h-24 mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-lg font-medium">No tasks for this day</p>
        <p className="text-sm">Tap the + button to add a task</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* All Day Tasks */}
      {allDayTasks.length > 0 && (
        <div className="mb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 text-sm text-red-500 font-medium pt-4">All day</div>
            <div className="flex-1 space-y-3">
              {allDayTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Time-based Tasks */}
      <div className="space-y-1">
        {timeSlots.map((time) => {
          const slotTasks = getTasksNearTime(time);
          const displayTime = formatTime(time, settings.timeFormat === '24h');

          return (
            <div key={time} className="flex items-start gap-4 min-h-[80px]">
              <div className="w-16 text-sm text-red-500 font-medium pt-4 flex-shrink-0">
                {displayTime.replace(':00', '')}
              </div>
              <div className="flex-1 flex gap-3 flex-wrap">
                {slotTasks.map((task) => (
                  <div key={task.id} className="flex-1 min-w-[200px] max-w-full">
                    <TaskCard task={task} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tasks outside the main time slots */}
      {tasks.filter((task) => {
        if (task.isAllDay) return false;
        const [taskHour] = task.startTime.split(':').map(Number);
        return taskHour < 8 || taskHour >= 16;
      }).length > 0 && (
        <div className="mt-6 space-y-3">
          <div className="text-sm text-gray-500 font-medium">Other tasks</div>
          {tasks
            .filter((task) => {
              if (task.isAllDay) return false;
              const [taskHour] = task.startTime.split(':').map(Number);
              return taskHour < 8 || taskHour >= 16;
            })
            .map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
        </div>
      )}
    </div>
  );
}
