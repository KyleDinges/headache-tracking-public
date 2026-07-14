import { addDays, format, subDays } from "date-fns";
import type { CalendarEvent, LogEntry, WeatherData } from "./types";

const today = new Date();
const key = (date: Date) => format(date, "yyyy-MM-dd");

export function emptyEntry(date: string): LogEntry {
  return { date, headache: "", severity: "", durationHours: "", sleepHours: "", screenTime: "", water: "", physicalActivity: "", bigEvent: "", bigEventDetails: "", stressLevel: "", ateNormally: "", intervention: "", interventionHelped: "", disruptedRoutine: "", notes: "" };
}

export const demoEntries: LogEntry[] = Array.from({ length: 90 }, (_, i) => {
  const date = key(subDays(today, 89 - i));
  const eventDay = i % 9 === 0 || i % 17 === 0;
  const lowSleep = i % 13 === 0;
  const headache = lowSleep || (eventDay && i % 2 === 0) ? "Y" : "N";
  return {
    ...emptyEntry(date),
    headache,
    severity: headache === "Y" ? String((i % 3) + 2) : "",
    durationHours: headache === "Y" ? String(["1.5", "2", "3.5"][i % 3]) : "",
    sleepHours: (lowSleep ? 6.2 : 7.1 + (i % 12) / 10).toFixed(1),
    screenTime: i % 7 === 0 ? "High" : i % 3 === 0 ? "Med" : "Low",
    water: i % 8 === 0 ? "Low" : i % 3 === 0 ? "Med" : "High",
    physicalActivity: i % 10 === 0 ? "Heavy" : i % 4 === 0 ? "None" : "Normal",
    bigEvent: eventDay ? "Y" : "N",
    bigEventDetails: eventDay ? "Scheduled activity" : "",
    stressLevel: eventDay ? "High" : i % 4 === 0 ? "Med" : "Low",
    ateNormally: i % 16 === 0 ? "N" : "Y",
    intervention: headache === "Y" && i % 2 === 0 ? "Rest and hydration" : "",
    interventionHelped: headache === "Y" && i % 2 === 0 ? "Y" : "",
    disruptedRoutine: headache === "Y" && i % 5 === 0 ? "Y" : "N",
    notes: i % 19 === 0 ? "Demo note: routine was different today." : "",
  };
});

export const demoWeather: WeatherData[] = Array.from({ length: 96 }, (_, i) => {
  const date = key(subDays(today, 92 - i));
  return { date, pressureMsl: Number((1014 + Math.sin(i * 0.42) * 9).toFixed(1)), temperature: Number((57 + Math.sin(i * 0.18) * 16).toFixed(1)), humidity: Math.round(56 + Math.cos(i * 0.27) * 23), precipitation: i % 11 === 0 ? 3.2 : i % 5 === 0 ? 0.4 : 0 };
});

export const demoEvents: CalendarEvent[] = Array.from({ length: 22 }, (_, i) => {
  const date = key(addDays(subDays(today, 86), i * 4));
  const tags: CalendarEvent["tags"][] = [["routine"], ["activity"], ["social"], ["schedule-change"]];
  const titles = ["Regular routine", "Physical activity", "Social plan", "Schedule change"];
  return { id: `demo-${i}`, date, title: titles[i % 4], tags: tags[i % 4] };
});
