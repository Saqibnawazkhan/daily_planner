import { Clock, Calendar, Sun, Moon, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../store/useStore';

export function SettingsPage() {
  const { settings, updateSettings } = useStore();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <p className="text-gray-500 text-sm font-medium">Preferences</p>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
      </div>

      {/* Settings List */}
      <div className="space-y-4">
        {/* Time Format */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Time Format</h3>
              <p className="text-sm text-gray-500">Choose 12 or 24 hour format</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => updateSettings({ timeFormat: '12h' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                settings.timeFormat === '12h'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              12 Hour
            </button>
            <button
              onClick={() => updateSettings({ timeFormat: '24h' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                settings.timeFormat === '24h'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              24 Hour
            </button>
          </div>
        </div>

        {/* Week Start */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Week Starts On</h3>
              <p className="text-sm text-gray-500">Set your preferred week start</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => updateSettings({ weekStart: 'monday' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                settings.weekStart === 'monday'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Monday
            </button>
            <button
              onClick={() => updateSettings({ weekStart: 'sunday' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                settings.weekStart === 'sunday'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Sunday
            </button>
          </div>
        </div>

        {/* Default Task Duration */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Default Task Duration</h3>
              <p className="text-sm text-gray-500">Duration for new tasks</p>
            </div>
          </div>
          <div className="flex gap-2">
            {[30, 60, 90, 120].map((duration) => (
              <button
                key={duration}
                onClick={() => updateSettings({ defaultTaskDuration: duration })}
                className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                  settings.defaultTaskDuration === duration
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {duration}m
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              {settings.theme === 'light' ? (
                <Sun className="w-5 h-5 text-blue-600" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Theme</h3>
              <p className="text-sm text-gray-500">Choose light or dark mode</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => updateSettings({ theme: 'light' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                settings.theme === 'light'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Sun className="w-4 h-4" />
              Light
            </button>
            <button
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                settings.theme === 'dark'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Moon className="w-4 h-4" />
              Dark
            </button>
          </div>
        </div>

        {/* Show Completed Tasks */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                {settings.showCompletedTasks ? (
                  <Eye className="w-5 h-5 text-pink-600" />
                ) : (
                  <EyeOff className="w-5 h-5 text-pink-600" />
                )}
              </div>
              <div>
                <h3 className="font-medium text-gray-800">Show Completed Tasks</h3>
                <p className="text-sm text-gray-500">Display finished tasks in timeline</p>
              </div>
            </div>
            <button
              onClick={() =>
                updateSettings({ showCompletedTasks: !settings.showCompletedTasks })
              }
              className={`relative w-14 h-8 rounded-full transition-colors ${
                settings.showCompletedTasks ? 'bg-pink-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                  settings.showCompletedTasks ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Version Info */}
      <div className="mt-auto pt-6 text-center">
        <p className="text-sm text-gray-400">Daily Planner v1.0.0</p>
      </div>
    </div>
  );
}
