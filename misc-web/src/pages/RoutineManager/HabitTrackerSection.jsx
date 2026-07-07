import { Fragment, useEffect, useState } from 'react';
import useMonthRoutineStore from '../../store/monthRoutineStore';
import { get_period_key } from './utils';

const EMPTY_HABIT_COLUMNS = [''];
const EMPTY_ARRAY = [];

const getTrackerDimensions = (viewportWidth) => {
  if (viewportWidth < 420) {
    return {
      dayLabelWidth: 42,
      cellHeight: 32,
    };
  }

  if (viewportWidth < 768) {
    return {
      dayLabelWidth: 48,
      cellHeight: 36,
    };
  }

  return {
    dayLabelWidth: 56,
    cellHeight: 44,
  };
};

function HabitTrackerSection({ year, month, month_length }) {
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const periodKey = get_period_key(year, month);
  const habitColumns = useMonthRoutineStore((state) => state.habitColumnsByPeriod[periodKey] ?? EMPTY_HABIT_COLUMNS);
  const habitStates = useMonthRoutineStore((state) => state.habitStatesByPeriod[periodKey] ?? EMPTY_ARRAY);
  const addHabitColumn = useMonthRoutineStore((state) => state.addHabitColumn);
  const removeHabitColumn = useMonthRoutineStore((state) => state.removeHabitColumn);
  const setHabitColumnLabel = useMonthRoutineStore((state) => state.setHabitColumnLabel);
  const toggleHabitCell = useMonthRoutineStore((state) => state.toggleHabitCell);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { dayLabelWidth, cellHeight } = getTrackerDimensions(viewportWidth);

  return (
    <section className="rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Habit Tracker</h2>
          <p className="text-sm text-slate-300">Click each cell to cycle done, missed, and clear.</p>
        </div>
        <button
          type="button"
          onClick={() => addHabitColumn(year, month)}
          className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/20"
        >
          Add habit
        </button>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid min-w-max gap-px overflow-hidden rounded-2xl bg-slate-800/80"
          style={{ gridTemplateColumns: `${dayLabelWidth}px repeat(${habitColumns.length}, minmax(128px, 1fr))` }}
        >
          <div
            className="flex items-center justify-center bg-slate-900 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
            style={{ height: cellHeight }}
          >
            Day
          </div>
          {habitColumns.map((habitName, columnIndex) => (
            <div
              key={`habit-column-${columnIndex}`}
              className="flex min-w-0 items-stretch gap-1 bg-slate-900 px-2"
              style={{ height: cellHeight }}
            >
              <input
                value={habitName}
                onChange={(event) => setHabitColumnLabel(year, month, columnIndex, event.target.value)}
                placeholder="Habit"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm font-medium text-slate-100 outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => removeHabitColumn(year, month, columnIndex)}
                className="text-sm font-semibold text-slate-500 transition hover:text-rose-300"
                aria-label={`Remove habit column ${habitName || columnIndex + 1}`}
              >
                ×
              </button>
            </div>
          ))}

          {Array.from({ length: month_length }, (_, dayIndex) => (
            <Fragment key={`habit-row-${dayIndex}`}>
              <div
                className="flex items-center justify-center bg-slate-900 text-sm font-semibold text-slate-300"
                style={{ height: cellHeight }}
              >
                {dayIndex + 1}
              </div>
              {habitColumns.map((habitName, columnIndex) => {
                const value = habitStates[dayIndex]?.[columnIndex] ?? 0;
                const cellLabel = value === 1 ? '✓' : value === 2 ? '✕' : '';
                const cellClassName =
                  value === 1
                    ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                    : value === 2
                      ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                      : 'bg-slate-950 text-slate-500 hover:bg-slate-900';

                return (
                  <button
                    key={`habit-cell-${dayIndex}-${columnIndex}`}
                    type="button"
                    onClick={() => toggleHabitCell(year, month, dayIndex, columnIndex)}
                    className={`flex items-center justify-center text-lg font-semibold transition ${cellClassName}`}
                    style={{ height: cellHeight }}
                    aria-label={`Day ${dayIndex + 1} habit ${habitName || columnIndex + 1}`}
                  >
                    {cellLabel}
                  </button>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HabitTrackerSection;