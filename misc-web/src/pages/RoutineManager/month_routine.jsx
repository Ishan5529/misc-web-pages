import HowIsItGoingSection from './HowIsItGoingSection';
import HabitTrackerSection from './HabitTrackerSection';
import SleepTrackerSection from './SleepTrackerSection';
import ErrorBoundary from '../../components/ErrorBoundary';

const ROUTINE_SECTION_COMPONENTS = {
  'how-is-it-going': HowIsItGoingSection,
  'habit-tracker': HabitTrackerSection,
  'sleep-tracker': SleepTrackerSection,
};

function MonthRoutine({ year, month, month_length, selectedSections = [] }) {
  const visibleSections = selectedSections
    .map((sectionKey) => ({
      key: sectionKey,
      Component: ROUTINE_SECTION_COMPONENTS[sectionKey],
    }))
    .filter(({ Component }) => Boolean(Component));

  return (
    <div className="h-full w-full">
      <div className="flex flex-col gap-2 h-full w-full">
        {visibleSections.length === 0 ? (
          <div className="rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 text-sm text-slate-300 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur">
            Select one or more sections to display them here.
          </div>
        ) : (
          visibleSections.map(({ key, Component }) => (
            <ErrorBoundary key={key}>
              <Component year={year} month={month} month_length={month_length} />
            </ErrorBoundary>
          ))
        )}
      </div>
    </div>
  );
}

export default MonthRoutine;