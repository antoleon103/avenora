
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

@Component({
  selector: 'app-activity-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity-player.html',
  styleUrl: './activity-player.scss',
})
export class ActivityPlayer {
  readonly questions = [
    { stars: 3, options: [2, 3, 4], answer: 3 },
    { stars: 5, options: [4, 5, 6], answer: 5 },
    { stars: 2, options: [1, 2, 3], answer: 2 },
    { stars: 4, options: [3, 4, 5], answer: 4 },
    { stars: 6, options: [5, 6, 7], answer: 6 },
  ];

  currentQuestionIndex = 0;
  selectedAnswer: number | null = null;
  feedback: 'correct' | 'incorrect' | null = null;
  completed = false;
  correctAnswers = 0;
  incorrectAttempts = 0;

  private readonly startedAt = Date.now();
  private completionSaved = false;

  get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

  get progressPercentage(): number {
    return (this.currentQuestionIndex / this.questions.length) * 100;
  }

  constructor(
    private router: Router,
    private progressService: ActivityProgressService,
  ) {}

  selectAnswer(answer: number): void {
    if (this.feedback === 'correct' || this.completed) {
      return;
    }

    this.selectedAnswer = answer;

    if (answer === this.currentQuestion.answer) {
      this.feedback = 'correct';
      this.correctAnswers++;
    } else {
      this.feedback = 'incorrect';
      this.incorrectAttempts++;
    }
  }

  tryAgain(): void {
    this.selectedAnswer = null;
    this.feedback = null;
  }

  nextQuestion(): void {
    if (this.feedback !== 'correct') {
      return;
    }

    if (this.currentQuestionIndex === this.questions.length - 1) {
      this.completed = true;
      this.saveCompletion();
      return;
    }

    this.currentQuestionIndex++;
    this.selectedAnswer = null;
    this.feedback = null;
  }

  private saveCompletion(): void {
    if (this.completionSaved) {
      return;
    }

    const activeChildId = localStorage.getItem('avenora_active_child');

    if (!activeChildId) {
      console.warn('No active child selected. Progress was not saved.');
      return;
    }

    const childId = Number(activeChildId);

    if (!Number.isFinite(childId)) {
      console.warn('Invalid active child ID. Progress was not saved.');
      return;
    }

    const totalQuestions = this.questions.length;

    const saved = this.progressService.recordCompletion({
      childId,
      activityId: 'count-the-stars',
      activityName: 'Count the Stars',
      category: 'Numbers',
      score: Math.round(
        (this.correctAnswers / totalQuestions) * 100,
      ),
      totalQuestions,
      correctAnswers: this.correctAnswers,
      incorrectAttempts: this.incorrectAttempts,
      attempts: this.correctAnswers + this.incorrectAttempts,
      timeSpentSeconds: Math.max(
        0,
        Math.round((Date.now() - this.startedAt) / 1000),
      ),
    });

    this.completionSaved = saved;

    if (!saved) {
      console.warn('Unable to save activity progress.');
    }
  }

  restartActivity(): void {
    this.currentQuestionIndex = 0;
    this.selectedAnswer = null;
    this.feedback = null;
    this.completed = false;
    this.correctAnswers = 0;
    this.incorrectAttempts = 0;
    this.completionSaved = false;
  }

  backToExplore(): void {
    this.router.navigate(['/explore']);
  }
}
