import { useEffect } from 'react';
import { useStore } from './store/useStore';
import { BottomNav } from './components/Layout';
import {
  TaskModal,
  CalendarModal,
  DescriptionModal,
  LocationModal,
} from './components/Modals';
import { HomePage, CalendarPage, SettingsPage, ProfilePage } from './pages';

function App() {
  const { currentPage, initializeStore } = useStore();

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'calendar':
        return <CalendarPage />;
      case 'settings':
        return <SettingsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* App Container - simulates phone/tablet on desktop */}
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        {/* Status Bar Simulation (for visual effect) */}
        <div className="h-6 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400" />

        {/* Main Content */}
        <div className="h-[calc(100vh-8rem)] md:h-[700px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 pb-24">{renderPage()}</div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNav />
        </div>
      </div>

      {/* Modals */}
      <TaskModal />
      <CalendarModal />
      <DescriptionModal />
      <LocationModal />
    </div>
  );
}

export default App;
