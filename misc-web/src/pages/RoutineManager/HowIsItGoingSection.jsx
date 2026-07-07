import useMonthRoutineStore from '../../store/monthRoutineStore';
import { get_period_key } from './utils';

function HowIsItGoingSection({ year, month, month_length }) {
  const notesByPeriod = useMonthRoutineStore((state) => state.notesByPeriod);
  const setNote = useMonthRoutineStore((state) => state.setNote);
  const periodKey = get_period_key(year, month);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-700/70 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/90 p-4 shadow-[0_24px_80px_rgba(2,6,23,0.45)] backdrop-blur sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">Daily reflection</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">How is it going? {month} {year}</h2>
          <p className="mt-1 text-sm text-slate-300">Capture a quick note for each day and keep the month in one place.</p>
        </div>
        <div className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
          {month_length} days
        </div>
      </div>

      <div className="space-y-3">
        {Array.from({ length: month_length }, (_, i) => {
          const noteValue = notesByPeriod[periodKey]?.[i] || '';

          return (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-3 transition hover:border-cyan-400/30 hover:bg-slate-900 sm:flex-row sm:items-start"
            >
              <div className="flex min-h-10 min-w-10 items-center justify-center self-start rounded-full bg-cyan-400/15 px-3 py-2 text-sm font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-400/20 sm:min-w-12">
                {i + 1}
              </div>
              <div className="flex-1">
                <label htmlFor={`monthly-note-${month}-${i}`} className="sr-only">
                  Note for day {i + 1}
                </label>
                <textarea
                  id={`monthly-note-${month}-${i}`}
                  placeholder="Enter your thoughts..."
                  value={noteValue}
                  onChange={(event) => setNote(year, month, i, event.target.value)}
                  rows={3}
                  className="min-h-24 w-full resize-none rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm leading-6 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 sm:text-base"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HowIsItGoingSection;