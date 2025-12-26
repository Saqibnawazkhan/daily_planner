import { format } from 'date-fns';
import { useStore } from '../../store/useStore';

export function Header() {
  const { selectedDate } = useStore();

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-gray-500 text-sm font-medium">Today</p>
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          {format(selectedDate, 'EEEE, dd MMM yyyy')}
        </h1>
      </div>
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
