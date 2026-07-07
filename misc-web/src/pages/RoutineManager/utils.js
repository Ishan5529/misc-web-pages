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

const get_current_year = () => new Date().getFullYear();

const get_years = (span = 5) => {
    const currentYear = get_current_year();

    return Array.from({ length: span * 2 + 1 }, (_, index) => currentYear - span + index);
};

const isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

const get_month_length = (month, year = get_current_year()) => {
    if (month === 'February') {
        return isLeapYear(year) ? 29 : 28;
    }

    return MONTH_LENGTHS[month];
};

const get_months = () => Object.keys(MONTH_LENGTHS);

const get_period_key = (year, month) => `${year}-${month}`;

export { get_current_month, get_current_year, get_years, get_month_length, get_months, get_period_key };