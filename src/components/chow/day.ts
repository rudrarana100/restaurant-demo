/* The shop's day runs from 13 to 23. */
export const OPENS = 13;
export const CLOSES = 23;
const LAST = CLOSES - 1;

export const hourLabel = (hour: number) => (hour === 12 ? "12 PM" : hour < 12 ? `${hour} AM` : `${hour - 12} PM`);

/* the last hour that can be chosen is an hour before closing */
export const tableHour = (hour: number) => Math.min(Math.max(hour, OPENS), LAST);
export const time24 = (hour: number) => `${hour}:00`;
export const TIMING = "1 PM to 11 PM, every day";
