import HowIsItGoingSection from './HowIsItGoingSection';
import TrackerSection from './TrackerSection';
import ErrorBoundary from '../../components/ErrorBoundary';

function MonthRoutine({ month, month_length }) {
  return (
    <div className="h-full w-full">
      <div className="flex flex-col gap-2 h-full w-full">
        <HowIsItGoingSection month={month} month_length={month_length} />
        <ErrorBoundary>
          <TrackerSection month={month} month_length={month_length} />
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default MonthRoutine;