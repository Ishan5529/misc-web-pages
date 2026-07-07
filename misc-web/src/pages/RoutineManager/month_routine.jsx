import useMonthRoutineStore from '../../store/monthRoutineStore';

function MonthRoutine({ month, month_length }) {
  const notesByMonth = useMonthRoutineStore((state) => state.notesByMonth);
  const setNote = useMonthRoutineStore((state) => state.setNote);

  return (
    <div className="h-full w-full">
      <div className="flex flex-col gap-2 h-full w-full">
        <div className="flex flex-col gap-2 p-2 text-lg font-medium text-white w-full h-full bg-gray-400">
          <p className="text-xl font-medium text-white">How is it going? ({month})</p>
          <div className="flex flex-col gap-2 w-full h-full">
            {Array.from({ length: month_length }, (_, i) => (
              <div className="flex flex-row gap-2 h-full w-full" key={i}>
                <p>{i + 1}.</p>
                <input
                  placeholder="Enter your thoughts..."
                  value={notesByMonth[month]?.[i] || ''}
                  onChange={(event) => setNote(month, i, event.target.value)}
                  className="bg-gray-300 text-gray-700 placeholder:text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 h-full w-full"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-row gap-2">
          <div className="p-2 text-lg font-medium text-white w-full h-full bg-gray-400">
            Habit Tracker
          </div>
          <div className="p-2 text-lg font-medium text-white w-full h-full bg-gray-400">
            Sleep Tracker
          </div>
        </div>
      </div>
    </div>
  );
}

export default MonthRoutine;