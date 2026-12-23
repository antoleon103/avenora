
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

interface LetterRound {
  target: string;
  options: string[];
  picture: string;
  word: string;
}

@Component({
  selector: 'app-letter-safari',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './letter-safari.html',
  styleUrl: './letter-safari.scss',
})
export class LetterSafari {
  rounds: LetterRound[] = [
    {
      target: 'A',
      options: ['M', 'A', 'S'],
      picture: '🍎',
      word: 'Apple',
    },
    {
      target: 'B',
      options: ['B', 'D', 'P'],
      picture: '🦋',
      word: 'Butterfly',
    },
    {
      target: 'C',
      options: ['G', 'O', 'C'],
      picture: '🐱',
      word: 'Cat',
    },
    {
      target: 'D',
      options: ['D', 'B', 'A'],
      picture: '🐶',
      word: 'Dog',
    },
    {
      target: 'E',
      options: ['F', 'E', 'L'],
      picture: '🐘',
      word: 'Elephant',
    },
  ];

  currentRound = 0;
  score = 0;
  selectedLetter: string | null = null;
  answered = false;
  finished = false;

  private startedAt = Date.now();
  private completionSaved = false;

  constructor(
    private router: Router,
    private progressService: ActivityProgressService,
  ) {}

  get round(): LetterRound {
    return this.rounds[this.currentRound];
  }

  get progress(): number {
    return ((this.currentRound + 1) / this.rounds.length) * 100;
  }

  chooseLetter(letter: string): void {
    if (this.answered || this.finished) {
      return;
    }

    this.selectedLetter = letter;
    this.answered = true;

    if (letter === this.round.target) {
      this.score++;
    }
  }

  nextRound(): void {
    if (!this.answered || this.finished) {
      return;
    }

    if (this.currentRound < this.rounds.length - 1) {
      this.currentRound++;
      this.selectedLetter = null;
      this.answered = false;
    } else {
      this.finished = true;
      this.saveCompletion();
    }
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

    const totalQuestions = this.rounds.length;
    const incorrectAttempts = totalQuestions - this.score;

    const saved = this.progressService.recordCompletion({
      childId,
      activityId: 'letter-safari',
      activityName: 'Letter Safari',
      category: 'Literacy',
      score: Math.round((this.score / totalQuestions) * 100),
      totalQuestions,
      correctAnswers: this.score,
      incorrectAttempts,
      attempts: totalQuestions,
      timeSpentSeconds: Math.max(
        0,
        Math.round((Date.now() - this.startedAt) / 1000),
      ),
    });

    this.completionSaved = saved;

    if (!saved) {
      console.warn('Unable to save Letter Safari progress.');
    }
  }

  restart(): void {
    this.currentRound = 0;
    this.score = 0;
    this.selectedLetter = null;
    this.answered = false;
    this.finished = false;

    this.startedAt = Date.now();
    this.completionSaved = false;
  }

  backToExplore(): void {
    this.router.navigate(['/explore']);
  }
}
