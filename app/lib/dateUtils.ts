export interface MonthData {
  name: string;
  dates: string[]; // Array of YYYY-MM-DD strings
}

/**
 * Generate all 365 days of 2026 in YYYY-MM-DD format
 */
export function generateYear2026(): string[] {
  const dates: string[] = [];
  const year = 2026;

  // Days in each month for 2026 (not a leap year)
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  for (let month = 0; month < 12; month++) {
    for (let day = 1; day <= daysInMonth[month]; day++) {
      const monthStr = String(month + 1).padStart(2, '0');
      const dayStr = String(day).padStart(2, '0');
      dates.push(`${year}-${monthStr}-${dayStr}`);
    }
  }

  return dates;
}

/**
 * Group dates by month
 */
export function groupByMonth(dates: string[]): MonthData[] {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const months: MonthData[] = [];

  for (let month = 0; month < 12; month++) {
    const monthStr = String(month + 1).padStart(2, '0');
    const monthDates = dates.filter(date => date.startsWith(`2026-${monthStr}`));

    months.push({
      name: monthNames[month],
      dates: monthDates,
    });
  }

  return months;
}

/**
 * Format date for display (e.g., "Jan 1")
 */
export function formatDateShort(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIndex = parseInt(month, 10) - 1;
  return `${monthNames[monthIndex]} ${parseInt(day, 10)}`;
}

/**
 * Format date for display (e.g., "January 1, 2026")
 */
export function formatDateLong(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthIndex = parseInt(month, 10) - 1;
  return `${monthNames[monthIndex]} ${parseInt(day, 10)}, ${year}`;
}

/**
 * Get day of week (0 = Sunday, 6 = Saturday)
 */
export function getDayOfWeek(dateStr: string): number {
  return new Date(dateStr).getDay();
}

/**
 * Get day name (e.g., "Monday")
 */
export function getDayName(dateStr: string): string {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return dayNames[getDayOfWeek(dateStr)];
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getToday(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
