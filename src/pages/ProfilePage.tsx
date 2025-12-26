import { CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useStore } from '../store/useStore';
import { startOfWeek, endOfWeek, eachDayOfInterval, format } from 'date-fns';
import { getDateString } from '../utils/date';

export function ProfilePage() {
  const { tasks } = useStore();

  // Calculate stats
  const today = new Date();
  const todayStr = getDateString(today);
  const todayTasks = tasks.filter((t) => t.date === todayStr);
  const todayCompleted = todayTasks.filter((t) => t.isCompleted).length;
  const todayPending = todayTasks.filter((t) => !t.isCompleted).length;

  // This week stats
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const weeklyStats = weekDays.map((day) => {
    const dateStr = getDateString(day);
    const dayTasks = tasks.filter((t) => t.date === dateStr);
    const completed = dayTasks.filter((t) => t.isCompleted).length;
    const total = dayTasks.length;
    return {
      day: format(day, 'EEE'),
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  });

  const totalCompleted = tasks.filter((t) => t.isCompleted).length;
  const totalTasks = tasks.length;
  const overallCompletionRate =
    totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <p className="text-gray-500 text-sm font-medium">Your Activity</p>
        <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-primary-500 to-pink-500 rounded-3xl p-6 mb-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold">Guest User</h2>
            <p className="text-white/70 text-sm">Using local storage</p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div className="text-center">
            <p className="text-2xl font-bold">{totalTasks}</p>
            <p className="text-xs text-white/70">Total Tasks</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{totalCompleted}</p>
            <p className="text-xs text-white/70">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{overallCompletionRate}%</p>
            <p className="text-xs text-white/70">Rate</p>
          </div>
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600">Completed Today</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{todayCompleted}</p>
        </div>
        <div className="bg-orange-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-orange-500" />
            <span className="text-sm text-gray-600">Pending Today</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">{todayPending}</p>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="bg-gray-50 rounded-2xl p-4 flex-1">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary-500" />
          <h3 className="font-medium text-gray-800">This Week</h3>
        </div>
        <div className="flex items-end justify-between h-32 px-2">
          {weeklyStats.map((stat) => (
            <div key={stat.day} className="flex flex-col items-center gap-2">
              <div className="w-8 bg-gray-200 rounded-full relative" style={{ height: '80px' }}>
                <div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-500 to-pink-500 rounded-full transition-all duration-500"
                  style={{
                    height: `${Math.max(stat.percentage, 5)}%`,
                  }}
                />
              </div>
              <span className="text-xs text-gray-500">{stat.day}</span>
              <span className="text-xs font-medium text-gray-700">
                {stat.completed}/{stat.total}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
