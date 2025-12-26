import { Home, LayoutGrid, Settings, User, Plus } from 'lucide-react';
import { useStore } from '../../store/useStore';

export function BottomNav() {
  const { currentPage, setCurrentPage, setActiveModal } = useStore();

  const navItems = [
    { id: 'home' as const, icon: Home, label: 'Home' },
    { id: 'calendar' as const, icon: LayoutGrid, label: 'Calendar' },
    { id: 'settings' as const, icon: Settings, label: 'Settings' },
    { id: 'profile' as const, icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:max-w-md z-40">
      <div className="relative">
        {/* Floating Add Button */}
        <button
          onClick={() => setActiveModal('createTask')}
          className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 z-10"
        >
          <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
        </button>

        {/* Navigation Bar */}
        <div className="bg-primary-400 md:rounded-full px-6 py-4 flex items-center justify-around">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-item p-2 rounded-lg transition-all duration-200 ${
                currentPage === item.id
                  ? 'text-white'
                  : 'text-white/60 hover:text-white/80'
              }`}
            >
              <item.icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
