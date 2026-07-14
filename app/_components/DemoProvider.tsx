"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoEntries, demoEvents, demoWeather } from "@/lib/demo-data";
import type { CalendarEvent, LogEntry, WeatherData } from "@/lib/types";

type DemoState = { entries: LogEntry[]; weather: WeatherData[]; events: CalendarEvent[]; saveEntry: (entry: LogEntry) => void; resetDemo: () => void };
const DemoContext = createContext<DemoState | null>(null);
const storageKey = "headache-tracker-portfolio-entries";

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<LogEntry[]>(demoEntries);
  useEffect(() => { const stored = localStorage.getItem(storageKey); if (stored) { try { setEntries(JSON.parse(stored)); } catch { /* ignore malformed local demo state */ } } }, []);
  const saveEntry = (entry: LogEntry) => setEntries((current) => { const next = [...current.filter((item) => item.date !== entry.date), entry].sort((a, b) => a.date.localeCompare(b.date)); localStorage.setItem(storageKey, JSON.stringify(next)); return next; });
  const resetDemo = () => { localStorage.removeItem(storageKey); setEntries(demoEntries); };
  const value = useMemo(() => ({ entries, weather: demoWeather, events: demoEvents, saveEntry, resetDemo }), [entries]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() { const value = useContext(DemoContext); if (!value) throw new Error("useDemo must be used within DemoProvider"); return value; }
