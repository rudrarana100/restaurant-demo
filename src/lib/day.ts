/* Lavassaa's day runs from 11 to 24 (midnight). */
export const LAST_TABLE = 23;

export const hourLabel = (hour: number) =>
  hour === 24 ? "Midnight" : hour === 12 ? "12 noon" : hour < 12 ? `${hour} am` : `${hour - 12} pm`;

/* the last bookable hour is an hour before closing */
export const tableHour = (hour: number) => Math.min(hour, LAST_TABLE);
export const time24 = (hour: number) => `${hour}:00`;
