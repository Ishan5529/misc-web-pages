import { Fragment, useEffect, useState } from 'react';
import useMonthRoutineStore from '../../store/monthRoutineStore';

const HOUR_VALUES = Array.from({ length: 25 }, (_, index) => index);
const EMPTY_HABIT_COLUMNS = [''];
const EMPTY_ARRAY = [];

const getTrackerDimensions = (viewportWidth) => {
  if (viewportWidth < 420) {
    return {
      dayLabelWidth: 42,
      hourCellWidth: 28,
      cellHeight: 32,
    };
  }

  if (viewportWidth < 768) {
    return {
      dayLabelWidth: 48,
      hourCellWidth: 34,
      cellHeight: 36,
    };
  }

  return {
    dayLabelWidth: 56,
    hourCellWidth: 44,
    cellHeight: 44,
  };
};

function TrackerSection({ month, month_length }) {
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const habitColumns = useMonthRoutineStore((state) => state.habitColumnsByMonth[month] ?? EMPTY_HABIT_COLUMNS);
  const habitStates = useMonthRoutineStore((state) => state.habitStatesByMonth[month] ?? EMPTY_ARRAY);
  const addHabitColumn = useMonthRoutineStore((state) => state.addHabitColumn);
  const removeHabitColumn = useMonthRoutineStore((state) => state.removeHabitColumn);
  const setHabitColumnLabel = useMonthRoutineStore((state) => state.setHabitColumnLabel);
  const toggleHabitCell = useMonthRoutineStore((state) => state.toggleHabitCell);
  const sleepHours = useMonthRoutineStore((state) => state.sleepHoursByMonth[month] ?? EMPTY_ARRAY);
  const setSleepHour = useMonthRoutineStore((state) => state.setSleepHour);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { dayLabelWidth, hourCellWidth, cellHeight } = getTrackerDimensions(viewportWidth);
  const graphWidth = dayLabelWidth + HOUR_VALUES.length * hourCellWidth;
  const graphHeight = cellHeight * (month_length + 1);

  const sleepPoints = sleepHours
    .map((hour, dayIndex) => {
      if (hour === null || hour === undefined) {
        return null;
      }

      return {
        dayIndex,
        x: dayLabelWidth + hour * hourCellWidth + hourCellWidth / 2,
        y: cellHeight + dayIndex * cellHeight + cellHeight / 2,
      };
    })
    .filter(Boolean);

  const sleepSegments = sleepPoints.reduce((segments, point, index) => {
    const previousPoint = sleepPoints[index - 1];

    if (!previousPoint || point.dayIndex - previousPoint.dayIndex > 1) {
      segments.push([point]);
      return segments;
    }

    segments[segments.length - 1].push(point);
    return segments;
  }, []);

  return (
    <div className="grid gap-4 xl:grid-cols-1">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">Habit Tracker</h2>
            <p className="text-sm text-slate-300">Click each cell to cycle done, missed, and clear.</p>
          </div>
          <button
            type="button"
            onClick={() => addHabitColumn(month)}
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
                  onChange={(event) => setHabitColumnLabel(month, columnIndex, event.target.value)}
                  placeholder="Habit"
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm font-medium text-slate-100 outline-none placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => removeHabitColumn(month, columnIndex)}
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
                      onClick={() => toggleHabitCell(month, dayIndex, columnIndex)}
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

      <section className="rounded-3xl border border-sky-700/70 bg-slate-950/70 p-4 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">Sleep Tracker</h2>
            <p className="text-sm text-slate-300">Click an hour for each day to build a live graph.</p>
          </div>
          <div className="rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-2 text-sm font-medium text-sky-200">
            Hours
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="relative inline-block">
            <svg
              aria-hidden="true"
              width={graphWidth}
              height={graphHeight}
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              className="pointer-events-none absolute left-0 top-0 z-20"
            >
              {sleepSegments.map((segment, segmentIndex) => (
                <polyline
                  key={`sleep-line-${segmentIndex}`}
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.9)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={segment.map((point) => `${point.x},${point.y}`).join(' ')}
                />
              ))}
              {sleepPoints.map((point, pointIndex) => (
                <circle key={`sleep-point-${pointIndex}`} cx={point.x} cy={point.y} r="5" fill="#38bdf8" />
              ))}
            </svg>

            <div
              className="relative z-10 grid min-w-max gap-px overflow-hidden rounded-2xl bg-slate-800/80"
              style={{ gridTemplateColumns: `${dayLabelWidth}px repeat(${HOUR_VALUES.length}, ${hourCellWidth}px)` }}
            >
              <div
                className="flex items-center justify-center bg-slate-900 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
                style={{ height: cellHeight, width: dayLabelWidth }}
              >
                Day
              </div>
              {HOUR_VALUES.map((hour) => (
                <div
                  key={`sleep-hour-label-${hour}`}
                  className="flex items-center justify-center bg-slate-900 text-xs font-semibold uppercase tracking-wide text-slate-400"
                  style={{ height: cellHeight, width: hourCellWidth }}
                >
                  {hour}
                </div>
              ))}

              {Array.from({ length: month_length }, (_, dayIndex) => (
                <Fragment key={`sleep-row-${dayIndex}`}>
                  <div
                    className="flex items-center justify-center bg-slate-900 text-sm font-semibold text-slate-300"
                    style={{ height: cellHeight, width: dayLabelWidth }}
                  >
                    {dayIndex + 1}
                  </div>
                  {HOUR_VALUES.map((hour) => {
                    const selectedHour = sleepHours[dayIndex];
                    const isSelected = selectedHour === hour;

                    return (
                      <button
                        key={`sleep-cell-${dayIndex}-${hour}`}
                        type="button"
                        onClick={() => setSleepHour(month, dayIndex, hour)}
                        onDoubleClick={() => setSleepHour(month, dayIndex, null)}
                        className={`flex items-center justify-center border-0 text-sm font-semibold transition ${
                          isSelected
                            ? 'bg-sky-500/25 text-sky-100'
                            : 'bg-slate-950 text-slate-600 hover:bg-slate-900 hover:text-slate-300'
                        }`}
                        style={{ height: cellHeight, width: hourCellWidth }}
                        aria-label={`Day ${dayIndex + 1}, ${hour} hours of sleep`}
                      >
                        {isSelected ? '●' : ''}
                      </button>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TrackerSection;