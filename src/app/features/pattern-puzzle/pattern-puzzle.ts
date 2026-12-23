
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

type Difficulty = 'easy' | 'medium' | 'hard';

interface PuzzleQuestion {
  id: number;
  sequence: string[];
  options: string[];
  answer: string;
  explanation: string;
  difficulty: Difficulty;
  hint: string;
}

@Component({
  selector: 'app-pattern-puzzle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pattern-puzzle.html',
  styleUrl: './pattern-puzzle.scss'
})
export class PatternPuzzle implements OnDestroy {

  readonly difficulties: {
    id: Difficulty;
    label: string;
    description: string;
    icon: string;
  }[] = [
    {
      id: 'easy',
      label: 'Easy',
      description: 'Simple repeating patterns',
      icon: '🌱'
    },
    {
      id: 'medium',
      label: 'Medium',
      description: 'Discover longer patterns',
      icon: '🌻'
    },
    {
      id: 'hard',
      label: 'Hard',
      description: 'Challenge your thinking',
      icon: '🚀'
    }
  ];

  private readonly questionBank: PuzzleQuestion[] = [
    // EASY
    {
      id: 1,
      sequence: ['🔴', '🟡', '🔴', '🟡'],
      options: ['🔴', '🟢', '🔵'],
      answer: '🔴',
      explanation: 'The pattern repeats red, yellow, red, yellow.',
      difficulty: 'easy',
      hint: 'Look at the two colours that keep repeating.'
    },
    {
      id: 2,
      sequence: ['🐱', '🐶', '🐱', '🐶'],
      options: ['🐱', '🐰', '🐶'],
      answer: '🐱',
      explanation: 'Cat and dog take turns in this pattern.',
      difficulty: 'easy',
      hint: 'Which animal appeared first?'
    },
    {
      id: 3,
      sequence: ['⭐', '❤️', '⭐', '❤️'],
      options: ['🌙', '⭐', '❤️'],
      answer: '⭐',
      explanation: 'Star and heart repeat again and again.',
      difficulty: 'easy',
      hint: 'The star comes after the heart.'
    },
    {
      id: 4,
      sequence: ['🍎', '🍌', '🍎', '🍌'],
      options: ['🍇', '🍎', '🍌'],
      answer: '🍎',
      explanation: 'Apple and banana take turns.',
      difficulty: 'easy',
      hint: 'What comes after a banana?'
    },

    // MEDIUM
    {
      id: 5,
      sequence: ['🔴', '🔴', '🟡', '🔴', '🔴'],
      options: ['🟢', '🟡', '🔴'],
      answer: '🟡',
      explanation: 'Two red circles are followed by one yellow circle.',
      difficulty: 'medium',
      hint: 'Notice how many red circles appear before yellow.'
    },
    {
      id: 6,
      sequence: ['🐝', '🌸', '🌸', '🐝', '🌸'],
      options: ['🐝', '🌼', '🦋'],
      answer: '🌸',
      explanation: 'One bee is followed by two flowers.',
      difficulty: 'medium',
      hint: 'Count the flowers after each bee.'
    },
    {
      id: 7,
      sequence: ['🔺', '🟦', '🟢', '🔺', '🟦'],
      options: ['🔺', '🟢', '🟦'],
      answer: '🟢',
      explanation: 'Triangle, square and circle repeat in order.',
      difficulty: 'medium',
      hint: 'There are three shapes in the repeating group.'
    },
    {
      id: 8,
      sequence: ['🌞', '🌙', '🌙', '🌞', '🌙'],
      options: ['⭐', '🌞', '🌙'],
      answer: '🌙',
      explanation: 'One sun is followed by two moons.',
      difficulty: 'medium',
      hint: 'Look at the number of moons after each sun.'
    },

    // HARD
    {
      id: 9,
      sequence: ['🔴', '🟡', '🟢', '🔵', '🔴', '🟡'],
      options: ['🔵', '🟢', '🟡'],
      answer: '🟢',
      explanation: 'The four-colour sequence repeats from the beginning.',
      difficulty: 'hard',
      hint: 'Find the group of four colours.'
    },
    {
      id: 10,
      sequence: ['⭐', '⭐', '❤️', '🌙', '⭐', '⭐', '❤️'],
      options: ['⭐', '🌙', '❤️'],
      answer: '🌙',
      explanation: 'Two stars, one heart and one moon make the repeating group.',
      difficulty: 'hard',
      hint: 'Look for the group of four symbols.'
    },
    {
      id: 11,
      sequence: ['🐢', '🐰', '🐰', '🦊', '🐢', '🐰', '🐰'],
      options: ['🐢', '🐰', '🦊'],
      answer: '🦊',
      explanation: 'Turtle, two rabbits and fox repeat.',
      difficulty: 'hard',
      hint: 'Look at the animals that follow the two rabbits.'
    },
    {
      id: 12,
      sequence: ['🟢', '🔵', '🔵', '🟡', '🟢', '🔵', '🔵'],
      options: ['🟢', '🟡', '🔵'],
      answer: '🟡',
      explanation: 'Green, two blues and yellow form the repeating group.',
      difficulty: 'hard',
      hint: 'The pattern has four items in each group.'
    }
  ];

  selectedDifficulty: Difficulty | null = null;

  questions: PuzzleQuestion[] = [];
  currentQuestionIndex = 0;

  selectedAnswer: string | null = null;
  answered = false;
  isCorrect = false;

  score = 0;
  streak = 0;
  bestStreak = 0;

  showHint = false;
  showFeedback = false;
  completed = false;
  exitConfirmation = false;

  // Activity progress tracking
  private startedAt = 0;
  private completionSaved = false;
  private totalAttempts = 0;
  private incorrectAttempts = 0;

  private feedbackTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private router: Router,
    private activityProgressService: ActivityProgressService
  ) {}

  get currentQuestion(): PuzzleQuestion | null {
    return this.questions[this.currentQuestionIndex] ?? null;
  }

  get totalQuestions(): number {
    return this.questions.length;
  }

  get progress(): number {
    return this.totalQuestions
      ? ((this.currentQuestionIndex + (this.answered ? 1 : 0)) /
          this.totalQuestions) * 100
      : 0;
  }

  get isLastQuestion(): boolean {
    return this.currentQuestionIndex === this.totalQuestions - 1;
  }

  get accuracy(): number {
    return this.totalQuestions
      ? Math.round((this.score / this.totalQuestions) * 100)
      : 0;
  }

  startGame(difficulty: Difficulty): void {
    this.clearFeedbackTimer();

    this.selectedDifficulty = difficulty;

    this.questions = this.questionBank
      .filter(question => question.difficulty === difficulty)
      .map(question => ({
        ...question,
        options: this.shuffle([...question.options])
      }));

    this.currentQuestionIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;

    this.selectedAnswer = null;
    this.answered = false;
    this.isCorrect = false;

    this.showHint = false;
    this.showFeedback = false;
    this.completed = false;
    this.exitConfirmation = false;

    // Start a fresh attempt
    this.startedAt = Date.now();
    this.completionSaved = false;
    this.totalAttempts = 0;
    this.incorrectAttempts = 0;
  }

  selectAnswer(option: string): void {
    if (
      !this.currentQuestion ||
      this.answered ||
      this.completed
    ) {
      return;
    }

    this.selectedAnswer = option;
    this.answered = true;
    this.isCorrect = option === this.currentQuestion.answer;
    this.showFeedback = true;

    this.totalAttempts++;

    if (this.isCorrect) {
      this.score++;
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
    } else {
      this.incorrectAttempts++;
      this.streak = 0;
    }
  }

  nextQuestion(): void {
    if (!this.answered || this.completed) {
      return;
    }

    if (this.isLastQuestion) {
      this.completed = true;
      this.showFeedback = false;
      this.saveActivityCompletion();
      return;
    }

    this.currentQuestionIndex++;
    this.resetQuestionState();
  }

  previousQuestion(): void {
    if (this.currentQuestionIndex === 0 || this.completed) {
      return;
    }

    this.currentQuestionIndex--;
    this.resetQuestionState();
  }

  toggleHint(): void {
    this.showHint = !this.showHint;
  }

  private resetQuestionState(): void {
    this.selectedAnswer = null;
    this.answered = false;
    this.isCorrect = false;
    this.showHint = false;
    this.showFeedback = false;
  }

  restartGame(): void {
    if (this.selectedDifficulty) {
      this.startGame(this.selectedDifficulty);
    }
  }

  // Save completed activity progress
  private saveActivityCompletion(): void {
    if (this.completionSaved || !this.selectedDifficulty) {
      return;
    }

    const childId = Number(localStorage.getItem('avenora_active_child'));

    if (!childId || !Number.isFinite(childId)) {
      return;
    }

    const timeSpentSeconds = this.startedAt
      ? Math.max(0, Math.floor((Date.now() - this.startedAt) / 1000))
      : 0;

    const saved = this.activityProgressService.recordCompletion({
      childId,
      activityId: 'pattern-puzzle',
      activityName: 'Pattern Puzzle',
      category: 'Memory & Logic',
      score: Math.round((this.score / this.totalQuestions) * 100),
      totalQuestions: this.totalQuestions,
      correctAnswers: this.score,
      incorrectAttempts: this.incorrectAttempts,
      attempts: this.totalAttempts,
      timeSpentSeconds
    });

    if (saved) {
      this.completionSaved = true;
    }
  }

  askExit(): void {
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
    this.goToExplore();
  }

  goToExplore(): void {
    this.clearFeedbackTimer();
    this.router.navigate(['/explore']);
  }

  private shuffle<T>(items: T[]): T[] {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  private clearFeedbackTimer(): void {
    if (this.feedbackTimer) {
      clearTimeout(this.feedbackTimer);
      this.feedbackTimer = undefined;
    }
  }

  ngOnDestroy(): void {
    this.clearFeedbackTimer();
  }
}
