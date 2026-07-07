import { useEffect, useMemo, useRef, useState } from 'react';
import useMonthRoutineStore from '../../store/monthRoutineStore';
import MonthRoutine from './month_routine';
import { get_current_month, get_current_year, get_month_length, get_months, get_years } from './utils';

const ROUTINE_SECTIONS = [
  { value: 'how-is-it-going', label: 'How is it going?' },
  { value: 'habit-tracker', label: 'Habit Tracker' },
  { value: 'sleep-tracker', label: 'Sleep Tracker' },
];

function DropdownShell({ id, label, triggerLabel, valueLabel, children, panelClassName = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative w-full max-w-sm">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-200">
        {label}
      </label>
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((currentOpen) => !currentOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-left text-slate-100 shadow-[0_20px_60px_rgba(2,6,23,0.35)] transition hover:border-cyan-400/40 hover:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {triggerLabel}
          </span>
          <span className="mt-1 block truncate text-base font-medium text-slate-100">{valueLabel}</span>
        </span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition ${
            isOpen ? 'rotate-180 border-cyan-400/40 text-cyan-200' : ''
          }`}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>
      {isOpen ? (
        <div
          role="menu"
          className={`absolute z-20 mt-3 w-full overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950/95 p-2 shadow-[0_28px_90px_rgba(2,6,23,0.65)] backdrop-blur ${panelClassName}`}
        >
          {children(() => setIsOpen(false))}
        </div>
      ) : null}
    </div>
  );
}

function MonthDropdown({ currentMonth, months, selectedMonth, onChange }) {
  const displayMonth = selectedMonth || `Current Month (${currentMonth})`;

  return (
    <DropdownShell id="month-select" label="Month" triggerLabel="Select month" valueLabel={displayMonth}>
      {(closeDropdown) => (
        <div className="max-h-80 overflow-auto pr-1">
          <button
            type="button"
            onClick={() => {
              onChange('');
              closeDropdown();
            }}
            className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition ${
              selectedMonth === ''
                ? 'bg-cyan-400/15 text-cyan-100'
                : 'text-slate-200 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <span>Current Month</span>
            <span className="text-xs text-slate-400">{currentMonth}</span>
          </button>
          <div className="my-2 h-px bg-slate-800/90" />
          {months.map((monthName) => (
            <button
              key={monthName}
              type="button"
              onClick={() => {
                onChange(monthName);
                closeDropdown();
              }}
              className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition ${
                selectedMonth === monthName
                  ? 'bg-cyan-400/15 text-cyan-100'
                  : 'text-slate-200 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span>{monthName}</span>
              {selectedMonth === monthName ? <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Selected</span> : null}
            </button>
          ))}
        </div>
      )}
    </DropdownShell>
  );
}

function YearDropdown({ currentYear, years, selectedYear, onChange }) {
  const displayYear = selectedYear || `Current Year (${currentYear})`;

  return (
    <DropdownShell id="year-select" label="Year" triggerLabel="Select year" valueLabel={displayYear}>
      {(closeDropdown) => (
        <div className="max-h-80 overflow-auto pr-1">
          <button
            type="button"
            onClick={() => {
              onChange('');
              closeDropdown();
            }}
            className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition ${
              selectedYear === ''
                ? 'bg-cyan-400/15 text-cyan-100'
                : 'text-slate-200 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <span>Current Year</span>
            <span className="text-xs text-slate-400">{currentYear}</span>
          </button>
          <div className="my-2 h-px bg-slate-800/90" />
          {years.map((yearValue) => (
            <button
              key={yearValue}
              type="button"
              onClick={() => {
                onChange(yearValue);
                closeDropdown();
              }}
              className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition ${
                selectedYear === yearValue
                  ? 'bg-cyan-400/15 text-cyan-100'
                  : 'text-slate-200 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span>{yearValue}</span>
              {selectedYear === yearValue ? (
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Selected</span>
              ) : null}
            </button>
          ))}
        </div>
      )}
    </DropdownShell>
  );
}

function SectionDropdown({ sections, selectedSections, onChange }) {
  const selectedLabels = sections.filter((section) => selectedSections.includes(section.value)).map((section) => section.label);
  const displayValue =
    selectedLabels.length === 0
      ? 'No sections selected'
      : selectedLabels.length === sections.length
        ? 'All sections'
        : selectedLabels.join(', ');

  const toggleSection = (sectionValue) => {
    const nextSelectedSections = selectedSections.includes(sectionValue)
      ? selectedSections.filter((value) => value !== sectionValue)
      : [...selectedSections, sectionValue];

    onChange(nextSelectedSections);
  };

  return (
    <DropdownShell
      id="section-select"
      label="Sections"
      triggerLabel="Choose sections"
      valueLabel={displayValue}
      panelClassName="max-h-96 overflow-auto"
    >
      {() => (
        <div className="space-y-1 pr-1">
          {sections.map((section) => {
            const isSelected = selectedSections.includes(section.value);

            return (
              <label
                key={section.value}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl px-3 py-2.5 text-sm transition ${
                  isSelected ? 'bg-cyan-400/15 text-cyan-50' : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleSection(section.value)}
                  className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-400 focus:ring-cyan-400/40"
                />
                <span className="flex-1">
                  <span className="block font-medium">{section.label}</span>
                  <span className="block text-xs text-slate-400">
                    {section.value === 'how-is-it-going'
                      ? 'Daily note capture'
                      : section.value === 'habit-tracker'
                        ? 'Track habits by day'
                        : 'Record sleep hours'}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      )}
    </DropdownShell>
  );
}

function RoutineManagerPage() {
  const currentMonth = useMemo(() => get_current_month(), []);
  const currentYear = useMemo(() => get_current_year(), []);
  const selectedMonth = useMonthRoutineStore((state) => state.selectedMonth);
  const selectedYear = useMonthRoutineStore((state) => state.selectedYear);
  const setSelectedMonth = useMonthRoutineStore((state) => state.setSelectedMonth);
  const setSelectedYear = useMonthRoutineStore((state) => state.setSelectedYear);
  const [selectedSections, setSelectedSections] = useState(() => ROUTINE_SECTIONS.map((section) => section.value));
  const month = selectedMonth || currentMonth;
  const year = selectedYear || currentYear;
  const month_length = get_month_length(month, year);
  const months = useMemo(() => get_months(), []);
  const years = useMemo(() => get_years(), []);

  return (
    <div className="flex h-full w-full flex-col gap-4 p-2">
      <div className="rounded-[2rem] border border-slate-800/70 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/70 p-4 shadow-[0_28px_100px_rgba(2,6,23,0.45)] sm:p-5">
        <div className="mb-5 flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Routine dashboard</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">Routine Manager</h1>
          <p className="max-w-2xl text-sm text-slate-300">Choose a year and month, then turn sections on or off.</p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] xl:items-start">
          <YearDropdown currentYear={currentYear} years={years} selectedYear={selectedYear} onChange={setSelectedYear} />
          <MonthDropdown currentMonth={currentMonth} months={months} selectedMonth={selectedMonth} onChange={setSelectedMonth} />
          <SectionDropdown sections={ROUTINE_SECTIONS} selectedSections={selectedSections} onChange={setSelectedSections} />
        </div>
      </div>
      <MonthRoutine year={year} month={month} month_length={month_length} selectedSections={selectedSections} />
    </div>
  );
}

export default RoutineManagerPage;