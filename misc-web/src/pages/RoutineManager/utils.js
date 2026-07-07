const MONTH_LENGTHS = {
    January: 31,
    February: 28,
    March: 31,
    April: 30,
    May: 31,
    June: 30,
    July: 31,
    August: 31,
    September: 30,
    October: 31,
    November: 30,
    December: 31,
};

const get_current_month = () => new Date().toLocaleString('default', { month: 'long' });

const get_month_length = (month) => MONTH_LENGTHS[month];

const get_months = () => Object.keys(MONTH_LENGTHS);

export { get_current_month, get_month_length, get_months };