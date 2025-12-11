"use client";

import type { SurveyEntry } from './types';

const STORAGE_KEY = 'moodflix_survey_history';

export function addSurveyEntry(entry: SurveyEntry): void {
  if (typeof window === 'undefined') return;

  try {
    const history = getSurveyHistory();
    history.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error("Failed to save survey entry to localStorage:", error);
  }
}

export function getSurveyHistory(): SurveyEntry[] {
  if (typeof window === 'undefined') return [];

  try {
    const historyJson = localStorage.getItem(STORAGE_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Failed to retrieve survey history from localStorage:", error);
    // In case of parsing error, return an empty array to prevent app crash
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}
