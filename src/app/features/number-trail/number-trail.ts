
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

interface Flower {
  id: number;
  x: number;
  y: number;
  color: 'pink' | 'yellow' | 'purple' | 'white';
  counted: boolean;
  animation: boolean;
}

@Component({
  selector: 'app-number-trail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number-trail.html',
  styleUrl: './number-trail.scss'
})
export class NumberTrail implements OnDestroy {

  flowers: Flower[] = [
    { id: 1, x: 12, y: 23, color: 'pink', counted: false, animation: false },
    { id: 2, x: 28, y: 66, color: 'yellow', counted: false, animation: false },
    { id: 3, x: 39, y: 29, color: 'pink', counted: false, animation: false },
    { id: 4, x: 53, y: 70, color: 'purple', counted: false, animation: false },
    { id: 5, x: 68, y: 20, color: 'pink', counted: false, animation: false },
    { id: 6, x: 82, y: 60, color: 'yellow', counted: false, animation: false },
    { id: 7, x: 22, y: 45, color: 'white', counted: false, animation: false },
    { id: 8, x: 47, y: 46, color: 'pink', counted: false, animation: false },
    { id: 9, x: 74, y: 40, color: 'purple', counted: false, animation: false },
    { id: 10, x: 89, y: 28, color: 'pink', counted: false, animation: false },
    { id: 11, x: 35, y: 85, color: 'yellow', counted: false, animation: false },
    { id: 12, x: 60, y: 88, color: 'pink', counted: false, animation: false }
  ];

  totalPinkFlowers = 6;
  countedFlowers = 0;

  completed = false;
  celebration = false;
  exitConfirmation = false;

  // Activity progress tracking
  private startedAt = Date.now();
  private completionSaved = false;

  private animationTimers: ReturnType<typeof setTimeout>[] = [];

  constructor(
    private router: Router,
    private activityProgressService: ActivityProgressService
  ) {}

  countFlower(flower: Flower): void {
    if (
      flower.color !== 'pink' ||
      flower.counted ||
      this.completed
    ) {
      return;
    }

    flower.counted = true;
    flower.animation = true;
    this.countedFlowers++;

    const timer = setTimeout(() => {
      flower.animation = false;
    }, 650);

    this.animationTimers.push(timer);

    // Show completion popup after the final pink flower.
    if (this.countedFlowers === this.totalPinkFlowers) {
      this.completed = true;
      this.celebration = true;
      this.exitConfirmation = false;

      this.saveActivityCompletion();
    }
  }

  // Save completed activity progress
  private saveActivityCompletion(): void {
    if (this.completionSaved) {
      return;
    }

    const childId = Number(localStorage.getItem('avenora_active_child'));

    if (!childId || !Number.isFinite(childId)) {
      return;
    }

    const timeSpentSeconds = Math.max(
      0,
      Math.floor((Date.now() - this.startedAt) / 1000)
    );

    const saved = this.activityProgressService.recordCompletion({
      childId,
      activityId: 'number-trail',
      activityName: 'Number Trail - Flower Meadow',
      category: 'Numbers',
      score: 100,
      totalQuestions: this.totalPinkFlowers,
      correctAnswers: this.countedFlowers,
      incorrectAttempts: 0,
      attempts: this.totalPinkFlowers,
      timeSpentSeconds
    });

    if (saved) {
      this.completionSaved = true;
    }
  }

  restartGame(): void {
    this.clearAnimationTimers();

    this.flowers.forEach(flower => {
      flower.counted = false;
      flower.animation = false;
    });

    this.countedFlowers = 0;
    this.completed = false;
    this.celebration = false;
    this.exitConfirmation = false;

    // Start a fresh attempt
    this.startedAt = Date.now();
    this.completionSaved = false;
  }

  askExit(): void {
    // Do not show the exit popup after the game is completed.
    if (this.completed) {
      return;
    }

    this.exitConfirmation = true;
  }

  cancelExit(): void {
    this.exitConfirmation = false;
  }

  confirmExit(): void {
    this.exitConfirmation = false;
    this.goToAdventures();
  }

  goToAdventures(): void {
    this.clearAnimationTimers();
    this.router.navigate(['/activity/number-trail']);
  }

  private clearAnimationTimers(): void {
    this.animationTimers.forEach(timer => clearTimeout(timer));
    this.animationTimers = [];
  }

  ngOnDestroy(): void {
    this.clearAnimationTimers();
  }
}
