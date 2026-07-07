import { create } from 'zustand';
import { persist } from 'zustand/middleware';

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
      notesByMonth: {},
      habitColumnsByMonth: {},
      habitStatesByMonth: {},
      sleepHoursByMonth: {},
      setNote: (month, dayIndex, note) => {
        const currentNotes = get().notesByMonth[month] || {};
        set({
          notesByMonth: {
            ...get().notesByMonth,
            [month]: {
              ...currentNotes,
              [dayIndex]: note,
            },
          },
        });
      },
      getNote: (month, dayIndex) => {
        return get().notesByMonth[month]?.[dayIndex] || '';
      },
      addHabitColumn: (month) => {
        const habitColumnsByMonth = get().habitColumnsByMonth;
        const habitStatesByMonth = get().habitStatesByMonth;
        const currentColumns = habitColumnsByMonth[month] || createEmptyHabitColumns();
        const nextColumns = [...currentColumns, ''];
        const currentRows = habitStatesByMonth[month] || [];
        const nextRows = currentRows.map((row) => [...normalizeRow(row, currentColumns.length, 0), 0]);

        set({
          habitColumnsByMonth: {
            ...habitColumnsByMonth,
            [month]: nextColumns,
          },
          habitStatesByMonth: {
            ...habitStatesByMonth,
            [month]: nextRows,
          },
        });
      },
      removeHabitColumn: (month, columnIndex) => {
        const habitColumnsByMonth = get().habitColumnsByMonth;
        const habitStatesByMonth = get().habitStatesByMonth;
        const currentColumns = habitColumnsByMonth[month] || createEmptyHabitColumns();
        const nextColumns = currentColumns.filter((_, index) => index !== columnIndex);
        const visibleColumns = nextColumns.length > 0 ? nextColumns : createEmptyHabitColumns();
        const currentRows = habitStatesByMonth[month] || [];
        const nextRows = currentRows.map((row) =>
          normalizeRow(row, currentColumns.length, 0).filter((_, index) => index !== columnIndex)
        );

        set({
          habitColumnsByMonth: {
            ...habitColumnsByMonth,
            [month]: visibleColumns,
          },
          habitStatesByMonth: {
            ...habitStatesByMonth,
            [month]: nextRows,
          },
        });
      },
      setHabitColumnLabel: (month, columnIndex, label) => {
        const habitColumnsByMonth = get().habitColumnsByMonth;
        const currentColumns = habitColumnsByMonth[month] || createEmptyHabitColumns();

        set({
          habitColumnsByMonth: {
            ...habitColumnsByMonth,
            [month]: currentColumns.map((columnLabel, index) => (index === columnIndex ? label : columnLabel)),
          },
        });
      },
      toggleHabitCell: (month, dayIndex, columnIndex) => {
        const habitColumnsByMonth = get().habitColumnsByMonth;
        const habitStatesByMonth = get().habitStatesByMonth;
        const currentColumns = habitColumnsByMonth[month] || createEmptyHabitColumns();
        const currentRows = habitStatesByMonth[month] || [];
        const nextRows = createRowIfNeeded(currentRows, dayIndex, currentColumns.length, 0);
        const currentRow = normalizeRow(nextRows[dayIndex], currentColumns.length, 0);
        const nextRow = currentRow.map((value, index) => (index === columnIndex ? cycleHabitValue(value) : value));

        nextRows[dayIndex] = nextRow;

        set({
          habitStatesByMonth: {
            ...habitStatesByMonth,
            [month]: nextRows,
          },
        });
      },
      setSleepHour: (month, dayIndex, hour) => {
        const sleepHoursByMonth = get().sleepHoursByMonth;
        const currentHours = sleepHoursByMonth[month] || [];
        const nextHours = [...currentHours];

        nextHours[dayIndex] = hour;

        set({
          sleepHoursByMonth: {
            ...sleepHoursByMonth,
            [month]: nextHours,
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
