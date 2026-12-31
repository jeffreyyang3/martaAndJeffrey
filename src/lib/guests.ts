import guestData from "../data/guests.json";
import { normalizeName } from "./normalize";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function prepareGuest(key: string, record: unknown) {
  if (!key.trim() || !isRecord(record))
    throw new Error("Invalid guest record for " + key);
  const { tableNumber, welcomeNote } = record;
  if (
    typeof tableNumber !== "number" ||
    !Number.isSafeInteger(tableNumber) ||
    tableNumber < 1 ||
    typeof welcomeNote !== "string"
  ) {
    throw new Error("Invalid guest fields for " + key);
  }

  return {
    key,
    name: key,
    search: normalizeName(key),
    table: tableNumber,
    note: welcomeNote,
  };
}

if (!isRecord(guestData)) throw new Error("Expected a guest dictionary");
export const guests = Object.entries(guestData)
  .map(([key, record]) => prepareGuest(key, record))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
export const byKey = new Map(guests.map((guest) => [guest.key, guest]));
export const tables = [...new Set(guests.map((guest) => guest.table))]
  .sort((a, b) => a - b)
  .map((number) => ({
    number,
    guests: guests.filter((guest) => guest.table === number),
  }));
