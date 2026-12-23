
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

interface ShapeRound {
  name: string;
  shapeClass: string;
  options: string[];
  description: string;
}

@Component({
  selector: 'app-shape-builder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shape-builder.html',
  styleUrl: './shape-builder.scss',
})
export class ShapeBuilder {
  rounds: ShapeRound[] = [
    {
      name: 'Circle',
      shapeClass: 'circle',
      options: ['Triangle', 'Circle', 'Square'],
      description: 'A circle is round. It has no corners!',
    },
    {
      name: 'Square',
      shapeClass: 'square',
      options: ['Rectangle', 'Square', 'Circle'],
      description: 'A square has four equal sides.',
    },
    {
      name: 'Triangle',
      shapeClass: 'triangle',
      options: ['Triangle', 'Star', 'Square'],
      description: 'A triangle has three sides and three corners.',
    },
    {
      name: 'Rectangle',
      shapeClass: 'rectangle',
      options: ['Circle', 'Rectangle', 'Triangle'],
      description: 'A rectangle has four sides.',
    },
    {
      name: 'Star',
      shapeClass: 'star',
      options: ['Square', 'Star', 'Circle'],
      description: 'A star has five points in this activity!',
    },
  ];

  currentRound = 0;
  score = 0;
  selectedShape: string | null = null;
  answered = false;
  finished = false;

  private startedAt = Date.now();
  private completionSaved = false;

  constructor(
    private router: Router,
    private progressService: ActivityProgressService,
  ) {}

  get round(): ShapeRound {
    return this.rounds[this.currentRound];
  }

  get progress(): number {
    return ((this.currentRound + 1) / this.rounds.length) * 100;
  }

  chooseShape(shape: string): void {
    if (this.answered || this.finished) {
      return;
    }

    this.selectedShape = shape;
    this.answered = true;

    if (shape === this.round.name) {
      this.score++;
    }
  }

  nextRound(): void {
    if (!this.answered || this.finished) {
      return;
    }

    if (this.currentRound < this.rounds.length - 1) {
      this.currentRound++;
      this.selectedShape = null;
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
      activityId: 'shape-builder',
      activityName: 'Shape Builder',
      category: 'Shapes',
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
      console.warn('Unable to save Shape Builder progress.');
    }
  }

  restart(): void {
    this.currentRound = 0;
    this.score = 0;
    this.selectedShape = null;
    this.answered = false;
    this.finished = false;

    this.startedAt = Date.now();
    this.completionSaved = false;
  }

  backToExplore(): void {
    this.router.navigate(['/explore']);
  }
}
