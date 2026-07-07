import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { get_current_month, get_current_year, get_period_key } from '../pages/RoutineManager/utils';

const STORAGE_KEY = 'misc-web-pages:routine-manager:month-routine:v1';

const EMPTY_HABIT_COLUMNS = [''];

const createEmptyHabitColumns = () => EMPTY_HABIT_COLUMNS;

const normalizeRow = (row, length, fillValue) =>
  Array.from({ length }, (_, index) => row?.[index] ?? fillValue);

const cycleHabitValue = (value) => {
  if (value === 0) {
    return 1;
  }

  if (value === 1) {
    return 2;
  }

  return 0;
};

const createRowIfNeeded = (rows, rowIndex, columnCount, fillValue) => {
  const nextRows = [...rows];

  while (nextRows.length <= rowIndex) {
    nextRows.push(Array.from({ length: columnCount }, () => fillValue));
  }

  return nextRows;
};

const useMonthRoutineStore = create(
  persist(
    (set, get) => ({
      selectedYear: get_current_year(),
      selectedMonth: get_current_month(),
      notesByPeriod: {},
      habitColumnsByPeriod: {},
      habitStatesByPeriod: {},
      sleepHoursByPeriod: {},
      setSelectedYear: (year) => {
        set({ selectedYear: year });
      },
      setSelectedMonth: (month) => {
        set({ selectedMonth: month });
      },
      setNote: (year, month, dayIndex, note) => {
        const periodKey = get_period_key(year, month);
        const currentNotes = get().notesByPeriod[periodKey] || {};
        set({
          notesByPeriod: {
            ...get().notesByPeriod,
            [periodKey]: {
              ...currentNotes,
              [dayIndex]: note,
            },
          },
        });
      },
      getNote: (year, month, dayIndex) => {
        const periodKey = get_period_key(year, month);

        return get().notesByPeriod[periodKey]?.[dayIndex] || '';
      },
      addHabitColumn: (year, month) => {
        const periodKey = get_period_key(year, month);
        const habitColumnsByPeriod = get().habitColumnsByPeriod;
        const habitStatesByPeriod = get().habitStatesByPeriod;
        const currentColumns = habitColumnsByPeriod[periodKey] || createEmptyHabitColumns();
        const nextColumns = [...currentColumns, ''];
        const currentRows = habitStatesByPeriod[periodKey] || [];
        const nextRows = currentRows.map((row) => [...normalizeRow(row, currentColumns.length, 0), 0]);

        set({
          habitColumnsByPeriod: {
            ...habitColumnsByPeriod,
            [periodKey]: nextColumns,
          },
          habitStatesByPeriod: {
            ...habitStatesByPeriod,
            [periodKey]: nextRows,
          },
        });
      },
      removeHabitColumn: (year, month, columnIndex) => {
        const periodKey = get_period_key(year, month);
        const habitColumnsByPeriod = get().habitColumnsByPeriod;
        const habitStatesByPeriod = get().habitStatesByPeriod;
        const currentColumns = habitColumnsByPeriod[periodKey] || createEmptyHabitColumns();
        const nextColumns = currentColumns.filter((_, index) => index !== columnIndex);
        const visibleColumns = nextColumns.length > 0 ? nextColumns : createEmptyHabitColumns();
        const currentRows = habitStatesByPeriod[periodKey] || [];
        const nextRows = currentRows.map((row) =>
          normalizeRow(row, currentColumns.length, 0).filter((_, index) => index !== columnIndex)
        );

        set({
          habitColumnsByPeriod: {
            ...habitColumnsByPeriod,
            [periodKey]: visibleColumns,
          },
          habitStatesByPeriod: {
            ...habitStatesByPeriod,
            [periodKey]: nextRows,
          },
        });
      },
      setHabitColumnLabel: (year, month, columnIndex, label) => {
        const periodKey = get_period_key(year, month);
        const habitColumnsByPeriod = get().habitColumnsByPeriod;
        const currentColumns = habitColumnsByPeriod[periodKey] || createEmptyHabitColumns();

        set({
          habitColumnsByPeriod: {
            ...habitColumnsByPeriod,
            [periodKey]: currentColumns.map((columnLabel, index) => (index === columnIndex ? label : columnLabel)),
          },
        });
      },
      toggleHabitCell: (year, month, dayIndex, columnIndex) => {
        const periodKey = get_period_key(year, month);
        const habitColumnsByPeriod = get().habitColumnsByPeriod;
        const habitStatesByPeriod = get().habitStatesByPeriod;
        const currentColumns = habitColumnsByPeriod[periodKey] || createEmptyHabitColumns();
        const currentRows = habitStatesByPeriod[periodKey] || [];
        const nextRows = createRowIfNeeded(currentRows, dayIndex, currentColumns.length, 0);
        const currentRow = normalizeRow(nextRows[dayIndex], currentColumns.length, 0);
        const nextRow = currentRow.map((value, index) => (index === columnIndex ? cycleHabitValue(value) : value));

        nextRows[dayIndex] = nextRow;

        set({
          habitStatesByPeriod: {
            ...habitStatesByPeriod,
            [periodKey]: nextRows,
          },
        });
      },
      setSleepHour: (year, month, dayIndex, hour) => {
        const periodKey = get_period_key(year, month);
        const sleepHoursByPeriod = get().sleepHoursByPeriod;
        const currentHours = sleepHoursByPeriod[periodKey] || [];
        const nextHours = [...currentHours];

        nextHours[dayIndex] = hour;

        set({
          sleepHoursByPeriod: {
            ...sleepHoursByPeriod,
            [periodKey]: nextHours,
          },
        });
      },
    }),
    {
      name: STORAGE_KEY,
    }
  )
);

export default useMonthRoutineStore;
