
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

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
export class NumberTrail  {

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

  private animationTimers: ReturnType<typeof setTimeout>[] = [];

  constructor(private router: Router) {}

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

    if (this.countedFlowers === this.totalPinkFlowers) {
      this.completed = true;

      const celebrationTimer = setTimeout(() => {
        this.celebration = true;
      }, 350);

      this.animationTimers.push(celebrationTimer);
    }
  }

  restartGame(): void {
    this.animationTimers.forEach(timer => clearTimeout(timer));
    this.animationTimers = [];

    this.flowers.forEach(flower => {
      flower.counted = false;
      flower.animation = false;
    });

    this.countedFlowers = 0;
    this.completed = false;
    this.celebration = false;
    this.exitConfirmation = false;
  }

  askExit(): void {
    this.exitConfirmation = true;
  }

  cancelExit(): void {
    this.exitConfirmation = false;
  }

  confirmExit(): void {
    this.exitConfirmation = false;
    this.router.navigate(['/explore']);
  }
}
