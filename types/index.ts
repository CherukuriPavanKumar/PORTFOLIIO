// Shared data shapes for config/userData.ts.

export interface ExperienceEntry {
  id: number;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  /** Company site without protocol, e.g. "webbheads.com"; empty when there is none. */
  link: string;
  /** Markdown-ish bullet list: lines starting with "- ", **bold** supported. */
  description: string;
}

export interface UserData {
  experience: ExperienceEntry[];
}
