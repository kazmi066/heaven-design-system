import type { DateInputOrder, DatePart } from "./date-input.types.js";

export const DATE_INPUT_ORDERS = [
  "dmy",
  "mdy",
  "ymd",
] as const satisfies readonly DateInputOrder[];

export const DATE_PARTS: Record<DateInputOrder, readonly DatePart[]> = {
  dmy: ["day", "month", "year"],
  mdy: ["month", "day", "year"],
  ymd: ["year", "month", "day"],
};

export const DATE_INVALID_MESSAGE = "Enter a real date.";
