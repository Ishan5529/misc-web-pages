import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const STORAGE_KEY = 'misc-web-pages:routine-manager:month-routine:v1';

const useMonthRoutineStore = create(
  persist(
    (set, get) => ({
      notesByMonth: {},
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
    }),
    {
      name: STORAGE_KEY,
    }
  )
);

export default useMonthRoutineStore;
