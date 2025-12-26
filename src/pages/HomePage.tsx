import { Header } from '../components/Layout';
import { DateSelector } from '../components/DateSelector';
import { TaskTimeline } from '../components/TaskList';

export function HomePage() {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <DateSelector />
      <TaskTimeline />
    </div>
  );
}
