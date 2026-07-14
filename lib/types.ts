export type YesNo = "Y" | "N" | "";

export interface LogEntry {
  date: string;
  headache: YesNo;
  severity: string;
  durationHours: string;
  sleepHours: string;
  screenTime: "Low" | "Med" | "High" | "";
  water: "Low" | "Med" | "High" | "";
  physicalActivity: "None" | "Normal" | "Heavy" | "";
  bigEvent: YesNo;
  bigEventDetails: string;
  stressLevel: "Low" | "Med" | "High" | "";
  ateNormally: YesNo;
  intervention: string;
  interventionHelped: YesNo;
  disruptedRoutine: YesNo;
  notes: string;
}

export type EventTag = "routine" | "activity" | "social" | "schedule-change";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  tags: EventTag[];
}

export interface WeatherData {
  date: string;
  pressureMsl: number;
  temperature: number;
  humidity: number;
  precipitation: number;
}
