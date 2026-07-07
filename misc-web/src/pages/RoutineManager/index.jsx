import { useMemo, useState } from 'react';
import MonthRoutine from './month_routine';
import { get_current_month, get_month_length, get_months } from './utils';

function RoutineManagerPage() {
  const currentMonth = useMemo(() => get_current_month(), []);
  const [selectedMonth, setSelectedMonth] = useState('');
  const month = selectedMonth || currentMonth;
  const month_length = get_month_length(month);
  const months = useMemo(() => get_months(), []);

  return (
    <div className="flex flex-col h-full w-full p-2 gap-4">
      <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Routine Manager</h1>
      <div className="flex flex-col gap-2 max-w-sm">
        <label htmlFor="month-select" className="text-sm font-medium text-white">
          Select Month
        </label>
        <select
          id="month-select"
          className="bg-gray-300 text-gray-700 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 px-2 py-2"
          value={selectedMonth}
          onChange={(event) => setSelectedMonth(event.target.value)}
        >
          <option value="">Current Month ({currentMonth})</option>
          {months.map((monthName) => (
            <option key={monthName} value={monthName}>
              {monthName}
            </option>
          ))}
        </select>
      </div>
      <MonthRoutine month={month} month_length={month_length} />
    </div>
  );
}

export default RoutineManagerPage;