
import { Injectable } from '@angular/core';

export interface ActivityResult {
  id: string;
  childId: number;
  activityId: string;
  activityName: string;
  category: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAttempts: number;
  attempts: number;
  timeSpentSeconds: number;
  completedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class ActivityProgressService {
  private readonly storageKey = 'avenora_activity_progress';

  recordCompletion(
    result: Omit<ActivityResult, 'id' | 'completedAt'>,
  ): boolean {
    const activeChildId = localStorage.getItem('avenora_active_child');

    if (!activeChildId || Number(activeChildId) !== result.childId) {
      return false;
    }

    const records = this.getAllResults();

    const newResult: ActivityResult = {
      ...result,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      completedAt: new Date().toISOString(),
    };

    records.push(newResult);

    localStorage.setItem(this.storageKey, JSON.stringify(records));

    return true;
  }

  getAllResults(): ActivityResult[] {
    try {
      const saved = localStorage.getItem(this.storageKey);
      const records = saved ? JSON.parse(saved) : [];

      return Array.isArray(records) ? records : [];
    } catch {
      return [];
    }
  }

  getResultsForChild(childId: number): ActivityResult[] {
    return this.getAllResults().filter(
      (result) => result.childId === childId,
    );
  }
}
