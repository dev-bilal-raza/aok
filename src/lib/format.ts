import { isNextBatchCurrent } from "./dates";

export function formatFee(fee: number | null): string | null {
  return typeof fee === "number" && fee >= 0 ? `Rs ${fee.toLocaleString("en-US")}` : null;
}

/** Returns null once the batch date has passed in Karachi. */
export function formatBatch(date: string | null): string | null {
  if (!date || !isNextBatchCurrent(date)) return null;
  return new Date(`${date}T12:00:00+05:00`).toLocaleDateString("en-GB", {
    timeZone: "Asia/Karachi", weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}
