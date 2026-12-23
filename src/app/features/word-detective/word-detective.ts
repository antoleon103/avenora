
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

type GameState = 'intro' | 'playing' | 'completed';
type AgeGroup = '3-4' | '5-6' | '7-8';
type AnswerStatus = 'correct' | 'incorrect' | null;

interface AnswerOption {
  id: string;
  word: string;
  emoji: string;
}

interface Mystery {
  id: number;
  title: string;
  word: string;
  emoji: string;
  clues: string[];
  options: AnswerOption[];
}

interface RoundProgress {
  selectedAnswer: string | null;
  answerStatus: AnswerStatus;
  cluesRevealed: number;
  attempts: number;
  options: AnswerOption[];
}

@Component({
  selector: 'app-word-detective',
  standalone: true,
  imports: [],
  templateUrl: './word-detective.html',
  styleUrl: './word-detective.scss',
})
export class WordDetective {
  ageGroup: AgeGroup = '5-6';

  totalRounds = 10;
  gameState: GameState = 'intro';

  currentRound = 0;
  score = 0;
  stars = 0;
  attempts = 0;

  selectedAnswer: string | null = null;
  answerStatus: AnswerStatus = null;

  cluesRevealed = 1;
  currentOptions: AnswerOption[] = [];

  // Saves each mystery when navigating between questions
  roundProgress: RoundProgress[] = [];

  // Exit confirmation modal
  showExitConfirmation = false;

  // Activity progress tracking
  private startedAt = 0;
  private completionSaved = false;

  constructor(
    private router: Router,
    private activityProgressService: ActivityProgressService,
  ) {}

  private mysteries: Mystery[] = [
    {
      id: 1,
      title: 'The Lunchbox Secret',
      word: 'apple',
      emoji: '🍎',
      clues: [
        'I am often packed in a lunchbox. I can be red, green, or yellow.',
        'I grow on a tree, and I am usually round.',
        'When you bite me, I make a crunchy sound. I have a little core with seeds.',
      ],
      options: [
        { id: 'orange', word: 'Orange', emoji: '🍊' },
        { id: 'apple', word: 'Apple', emoji: '🍎' },
        { id: 'banana', word: 'Banana', emoji: '🍌' },
      ],
    },
    {
      id: 2,
      title: 'The Night Watcher',
      word: 'owl',
      emoji: '🦉',
      clues: [
        'I am awake when many other animals are sleeping.',
        'I can fly quietly through the night.',
        'I have big round eyes, a hooked beak, and I say "hoo hoo".',
      ],
      options: [
        { id: 'eagle', word: 'Eagle', emoji: '🦅' },
        { id: 'parrot', word: 'Parrot', emoji: '🦜' },
        { id: 'owl', word: 'Owl', emoji: '🦉' },
      ],
    },
    {
      id: 3,
      title: 'The Rainy Day Friend',
      word: 'umbrella',
      emoji: '☂️',
      clues: [
        'I usually come out when the weather changes.',
        'I help you stay dry when you are outside.',
        'You hold my handle and open me above your head when it rains.',
      ],
      options: [
        { id: 'jacket', word: 'Jacket', emoji: '🧥' },
        { id: 'umbrella', word: 'Umbrella', emoji: '☂️' },
        { id: 'cap', word: 'Cap', emoji: '🧢' },
      ],
    },
    {
      id: 4,
      title: 'The Ocean Mystery',
      word: 'dolphin',
      emoji: '🐬',
      clues: [
        'I live in the ocean, but I need to come to the surface to breathe.',
        'I am not a fish. I breathe air through a special opening on top of my head.',
        'I am a clever marine mammal. I make clicking and whistling sounds to communicate, and I love jumping out of the water.',
      ],
      options: [
        { id: 'shark', word: 'Shark', emoji: '🦈' },
        { id: 'dolphin', word: 'Dolphin', emoji: '🐬' },
        { id: 'sea turtle', word: 'Sea Turtle', emoji: '🐢' },
      ],
    },
    {
      id: 5,
      title: 'The Frozen Treat',
      word: 'ice cream',
      emoji: '🍦',
      clues: [
        'I am a treat that people love on hot days.',
        'I come in many flavors and can be very cold.',
        'I melt quickly, and you may eat me from a cone or a cup.',
      ],
      options: [
        { id: 'cake', word: 'Cake', emoji: '🍰' },
        { id: 'ice cream', word: 'Ice Cream', emoji: '🍦' },
        { id: 'cookie', word: 'Cookie', emoji: '🍪' },
      ],
    },
    {
      id: 6,
      title: 'The Time Keeper',
      word: 'clock',
      emoji: '🕰️',
      clues: [
        'I help people know when it is time to do something.',
        'You might look at me before school or before bedtime.',
        'I have a face with numbers and hands that move around it.',
      ],
      options: [
        { id: 'calendar', word: 'Calendar', emoji: '📅' },
        { id: 'clock', word: 'Clock', emoji: '⏰' },
        { id: 'ruler', word: 'Ruler', emoji: '📏' },
      ],
    },
    {
      id: 7,
      title: 'The Tiny Artist',
      word: 'butterfly',
      emoji: '🦋',
      clues: [
        'I begin my life looking very different from how I end it.',
        'I visit flowers and can move from one to another.',
        'I have colorful wings and start life as a caterpillar.',
      ],
      options: [
        { id: 'bee', word: 'Bee', emoji: '🐝' },
        { id: 'butterfly', word: 'Butterfly', emoji: '🦋' },
        { id: 'ladybug', word: 'Ladybug', emoji: '🐞' },
      ],
    },
    {
      id: 8,
      title: 'The Railway Explorer',
      word: 'train',
      emoji: '🚆',
      clues: [
        'I travel on a special path that vehicles on the road cannot use.',
        'My path is made of two long metal rails.',
        'I have many connected coaches, and I carry passengers from one station to another.',
      ],
      options: [
        { id: 'car', word: 'Car', emoji: '🚗' },
        { id: 'train', word: 'Train', emoji: '🚆' },
        { id: 'bus', word: 'Bus', emoji: '🚌' },
      ],
    },
    {
      id: 9,
      title: 'The Mark Maker',
      word: 'pencil',
      emoji: '✏️',
      clues: [
        'I leave marks on paper, but I do not use ink.',
        'My marks can be rubbed away using an eraser.',
        'I have a wooden body, a dark graphite tip, and become sharper when I visit a sharpener.',
      ],
      options: [
        { id: 'marker', word: 'Marker', emoji: '🖍️' },
        { id: 'pencil', word: 'Pencil', emoji: '✏️' },
        { id: 'paintbrush', word: 'Paintbrush', emoji: '🖌️' },
      ],
    },
    {
      id: 10,
      title: 'The Snowy Swimmer',
      word: 'penguin',
      emoji: '🐧',
      clues: [
        'I am a bird, but I do things a little differently.',
        'I live in very cold places and love swimming.',
        'I have black and white feathers, waddle on land, and cannot fly.',
      ],
      options: [
        { id: 'seal', word: 'Seal', emoji: '🦭' },
        { id: 'penguin', word: 'Penguin', emoji: '🐧' },
        { id: 'swan', word: 'Swan', emoji: '🦢' },
      ],
    },
  ];

  // Current mystery
  get currentMystery(): Mystery | null {
    return this.mysteries[this.currentRound] ?? null;
  }

  // Visible clues
  get visibleClues(): string[] {
    return this.currentMystery?.clues.slice(0, this.cluesRevealed) ?? [];
  }

  // Check if more clues are available
  get hasMoreClues(): boolean {
    return (
      this.currentMystery !== null &&
      this.cluesRevealed < this.currentMystery.clues.length
    );
  }

  // Number of answer options according to age
  get choiceCount(): number {
    switch (this.ageGroup) {
      case '3-4':
        return 2;
      case '5-6':
        return 3;
      case '7-8':
        return 3;
    }
  }

  // Progress across all completed mysteries
  get progress(): number {
    const completedRounds = this.roundProgress.filter(
      (round) => round?.answerStatus === 'correct',
    ).length;

    return (completedRounds / this.totalRounds) * 100;
  }

  get isLastRound(): boolean {
    return this.currentRound === this.totalRounds - 1;
  }

  get completionPercentage(): number {
    return (this.score / this.totalRounds) * 100;
  }

  // Start game
  startGame(): void {
    this.currentRound = 0;
    this.score = 0;
    this.stars = 0;
    this.roundProgress = [];
    this.gameState = 'playing';

    this.startedAt = Date.now();
    this.completionSaved = false;

    this.resetRound();
  }

  // Select answer
  selectAnswer(option: AnswerOption): void {
    if (this.gameState !== 'playing' || this.answerStatus === 'correct') {
      return;
    }

    this.selectedAnswer = option.id;
    this.attempts++;

    if (option.id === this.currentMystery?.word) {
      this.answerStatus = 'correct';
    } else {
      this.answerStatus = 'incorrect';
    }

    this.saveRoundProgress();
    this.updateScore();
  }

  // Reveal next clue
  revealHint(): void {
    if (this.hasMoreClues && this.gameState === 'playing') {
      this.cluesRevealed++;
      this.answerStatus = null;
      this.selectedAnswer = null;

      this.saveRoundProgress();
    }
  }

  // Move to next mystery
  nextRound(): void {
    if (this.answerStatus !== 'correct') {
      return;
    }

    this.saveRoundProgress();

    if (this.isLastRound) {
      this.gameState = 'completed';
      this.saveActivityCompletion();
      return;
    }

    this.currentRound++;
    this.loadRoundProgress();
  }

  // Move to previous mystery
  previousRound(): void {
    if (this.gameState !== 'playing' || this.currentRound === 0) {
      return;
    }

    this.saveRoundProgress();
    this.currentRound--;
    this.loadRoundProgress();
  }

  // Restart entire game
  restartGame(): void {
    this.startGame();
  }

  // Reset current mystery
  resetRound(): void {
    this.selectedAnswer = null;
    this.answerStatus = null;
    this.cluesRevealed = 1;
    this.attempts = 0;

    this.prepareOptions();
    this.saveRoundProgress();
  }

  // Save current mystery state
  private saveRoundProgress(): void {
    this.roundProgress[this.currentRound] = {
      selectedAnswer: this.selectedAnswer,
      answerStatus: this.answerStatus,
      cluesRevealed: this.cluesRevealed,
      attempts: this.attempts,
      options: [...this.currentOptions],
    };
  }

  // Restore saved mystery state
  private loadRoundProgress(): void {
    const saved = this.roundProgress[this.currentRound];

    if (saved) {
      this.selectedAnswer = saved.selectedAnswer;
      this.answerStatus = saved.answerStatus;
      this.cluesRevealed = saved.cluesRevealed;
      this.attempts = saved.attempts;
      this.currentOptions = [...saved.options];
    } else {
      this.selectedAnswer = null;
      this.answerStatus = null;
      this.cluesRevealed = 1;
      this.attempts = 0;

      this.prepareOptions();
      this.saveRoundProgress();
    }

    this.updateScore();
  }

  // Update score without duplicating points
  private updateScore(): void {
    this.score = this.roundProgress.filter(
      (round) => round?.answerStatus === 'correct',
    ).length;

    this.stars = this.score;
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

    const totalAttempts = this.roundProgress.reduce(
      (total, round) => total + (round?.attempts ?? 0),
      0,
    );

    const incorrectAttempts = Math.max(0, totalAttempts - this.score);

    const timeSpentSeconds = this.startedAt
      ? Math.max(0, Math.floor((Date.now() - this.startedAt) / 1000))
      : 0;

    const saved = this.activityProgressService.recordCompletion({
      childId,
      activityId: 'word-detective',
      activityName: 'Word Detective',
      category: 'Literacy',
      score: this.completionPercentage,
      totalQuestions: this.totalRounds,
      correctAnswers: this.score,
      incorrectAttempts,
      attempts: totalAttempts,
      timeSpentSeconds,
    });

    if (saved) {
      this.completionSaved = true;
    }
  }

  // Exit confirmation
  exitGame(): void {
    this.showExitConfirmation = true;
  }

  cancelExit(): void {
    this.showExitConfirmation = false;
  }

  confirmExit(): void {
    this.showExitConfirmation = false;
    this.router.navigateByUrl('/explore');
  }

  // Prepare shuffled options
  private prepareOptions(): void {
    const mystery = this.currentMystery;

    if (!mystery) {
      this.currentOptions = [];
      return;
    }

    const correctOption = mystery.options.find(
      (option) => option.id === mystery.word,
    );

    const incorrectOptions = mystery.options.filter(
      (option) => option.id !== mystery.word,
    );

    if (!correctOption) {
      this.currentOptions = [];
      return;
    }

    const selectedIncorrect = this.shuffle(incorrectOptions).slice(
      0,
      this.choiceCount - 1,
    );

    this.currentOptions = this.shuffle([
      correctOption,
      ...selectedIncorrect,
    ]);
  }

  // Shuffle array
  private shuffle<T>(items: T[]): T[] {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }
}
