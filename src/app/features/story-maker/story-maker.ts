
import { Component, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivityProgressService } from '../../core/services/activity-progress';

type StoryStep = 0 | 1 | 2 | 3;

interface StoryChoice {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

@Component({
  selector: 'app-story-maker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './story-maker.html',
  styleUrl: './story-maker.scss'
})
export class StoryMaker implements OnDestroy {
  currentStep: StoryStep = 0;
  exitConfirmation = false;
  storyCreated = false;

  selectedCharacter: StoryChoice | null = null;
  selectedSetting: StoryChoice | null = null;
  selectedAdventure: StoryChoice | null = null;

  // Progress tracking
  private startedAt = Date.now();
  private completionSaved = false;

  // Luna narration state
  narrationSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  narrationPlaying = false;
  narrationPaused = false;
  currentParagraphIndex = -1;

  private storytellerVoice: SpeechSynthesisVoice | null = null;
  private narrationRun = 0;

  characters: StoryChoice[] = [
    {
      id: 'bear',
      name: 'Benny the Bear',
      emoji: '🐻',
      description: 'A gentle and curious little bear'
    },
    {
      id: 'rabbit',
      name: 'Ruby the Rabbit',
      emoji: '🐰',
      description: 'A cheerful rabbit who loves exploring'
    },
    {
      id: 'fox',
      name: 'Felix the Fox',
      emoji: '🦊',
      description: 'A clever fox with a big imagination'
    },
    {
      id: 'turtle',
      name: 'Toby the Turtle',
      emoji: '🐢',
      description: 'A patient turtle who loves making friends'
    },
    {
      id: 'cat',
      name: 'Milo the Cat',
      emoji: '🐱',
      description: 'A playful kitten who loves surprises'
    },
    {
      id: 'elephant',
      name: 'Ellie the Elephant',
      emoji: '🐘',
      description: 'A kind elephant with a brave heart'
    }
  ];

  settings: StoryChoice[] = [
    {
      id: 'forest',
      name: 'Magical Forest',
      emoji: '🌳',
      description: 'A forest full of wonders'
    },
    {
      id: 'castle',
      name: 'Dreamy Castle',
      emoji: '🏰',
      description: 'A castle above the clouds'
    },
    {
      id: 'ocean',
      name: 'Underwater World',
      emoji: '🌊',
      description: 'A colourful world beneath the sea'
    },
    {
      id: 'space',
      name: 'Outer Space',
      emoji: '🚀',
      description: 'A journey among the stars'
    },
    {
      id: 'garden',
      name: 'Flower Garden',
      emoji: '🌷',
      description: 'A garden filled with tiny surprises'
    },
    {
      id: 'mountain',
      name: 'Snowy Mountains',
      emoji: '🏔️',
      description: 'A magical adventure in the snow'
    }
  ];

  adventures: StoryChoice[] = [
    {
      id: 'treasure',
      name: 'Find a Treasure',
      emoji: '💎',
      description: 'Discover a hidden surprise'
    },
    {
      id: 'friend',
      name: 'Make a New Friend',
      emoji: '🤝',
      description: 'Meet someone special'
    },
    {
      id: 'mystery',
      name: 'Solve a Mystery',
      emoji: '🔍',
      description: 'Follow clues and discover the truth'
    },
    {
      id: 'rescue',
      name: 'Help Someone',
      emoji: '💛',
      description: 'Go on a kind-hearted mission'
    },
    {
      id: 'magic',
      name: 'Discover Magic',
      emoji: '✨',
      description: 'Find something extraordinary'
    },
    {
      id: 'festival',
      name: 'Join a Celebration',
      emoji: '🎉',
      description: 'Enjoy a wonderful celebration'
    }
  ];

  constructor(
    private router: Router,
    private ngZone: NgZone,
    private activityProgress: ActivityProgressService
  ) {}

  get progress(): number {
    return this.storyCreated ? 100 : (this.currentStep / 3) * 100;
  }

  get storyTitle(): string {
    const titles: Record<string, string> = {
      treasure: 'The Secret of the Hidden Treasure',
      friend: 'A Friend Like No Other',
      mystery: 'The Little Mystery',
      rescue: 'A Heart Full of Kindness',
      magic: 'The Day Magic Appeared',
      festival: 'The Wonderful Celebration'
    };

    return titles[this.selectedAdventure?.id ?? ''] ?? 'A Little Adventure';
  }

  get storyParagraphs(): string[] {
    if (!this.selectedCharacter || !this.selectedSetting || !this.selectedAdventure) {
      return [];
    }

    const character = this.selectedCharacter.name;
    const setting = this.selectedSetting.name;

    const stories: Record<string, string[]> = {
      treasure: [
        `One beautiful morning, ${character} went exploring in the ${setting}. The birds were singing, and the breeze was gentle.`,
        `Suddenly, something shiny appeared between the leaves. It was a little map! It showed the way to a secret treasure.`,
        `${character} followed the clues carefully and discovered a beautiful treasure chest. Inside was a collection of colourful stars and a special note.`,
        `The note said, "The greatest treasure is the joy of discovering something new." ${character} smiled and shared the wonderful discovery with friends.`
      ],
      friend: [
        `${character} was exploring the ${setting} when a tiny voice called out for help.`,
        `A little creature was sitting alone. It looked shy and did not know anyone nearby.`,
        `${character} smiled, said hello and invited the new friend to explore together. Soon they were laughing and sharing stories.`,
        `By sunset, they had become the best of friends. ${character} discovered that a simple hello can begin a beautiful friendship.`
      ],
      mystery: [
        `${character} noticed something unusual in the ${setting}. Three tiny footprints led towards a mysterious little door.`,
        `Curious, ${character} followed the footprints and found a trail of sparkling clues.`,
        `After looking carefully, ${character} discovered that the clues belonged to a little bird who had lost its favourite golden bell.`,
        `The bell was found beneath a soft pile of leaves. Everyone celebrated, and ${character} learned that patience and careful thinking can solve mysteries.`
      ],
      rescue: [
        `${character} was enjoying a peaceful day in the ${setting} when a worried little friend appeared.`,
        `The friend needed help finding the way home. Without hesitation, ${character} offered to help.`,
        `Together, they crossed little paths, asked friendly animals for directions and finally found the way.`,
        `The friend was so happy! ${character} felt wonderful because helping someone can make the world a brighter place.`
      ],
      magic: [
        `One day, ${character} discovered a tiny glowing sparkle in the ${setting}. It was a magical little star.`,
        `The star began to glow brighter and showed ${character} a world filled with beautiful colours and floating lights.`,
        `With a wave of its magic, flowers danced, butterflies sang and the sky filled with sparkling shapes.`,
        `Before disappearing, the star left a message: "A little imagination can make every day magical." ${character} never forgot that special day.`
      ],
      festival: [
        `${character} arrived at the ${setting} and found everyone getting ready for a wonderful celebration.`,
        `There were colourful decorations, cheerful music and delicious treats. Everyone was busy preparing something special.`,
        `${character} helped decorate the place and invited new friends to join the fun.`,
        `Soon everyone was dancing and smiling together. It was a celebration full of friendship, kindness and happiness.`
      ]
    };

    return stories[this.selectedAdventure.id] ?? [];
  }

  selectCharacter(choice: StoryChoice): void {
    this.selectedCharacter = choice;
  }

  selectSetting(choice: StoryChoice): void {
    this.selectedSetting = choice;
  }

  selectAdventure(choice: StoryChoice): void {
    this.selectedAdventure = choice;
  }

  canContinue(): boolean {
    if (this.currentStep === 0) return !!this.selectedCharacter;
    if (this.currentStep === 1) return !!this.selectedSetting;
    if (this.currentStep === 2) return !!this.selectedAdventure;
    return false;
  }

  nextStep(): void {
    if (!this.canContinue()) return;

    if (this.currentStep < 2) {
      this.currentStep = (this.currentStep + 1) as StoryStep;
      return;
    }

    this.createStory();
  }

  previousStep(): void {
    if (this.currentStep > 0 && !this.storyCreated) {
      this.currentStep = (this.currentStep - 1) as StoryStep;
    }
  }

  createStory(): void {
    if (!this.selectedCharacter || !this.selectedSetting || !this.selectedAdventure) {
      return;
    }

    this.stopStory();

    this.storyCreated = true;
    this.currentStep = 3;

    this.saveProgress();
  }

  // Save completed activity progress
  private saveProgress(): void {
    if (this.completionSaved) return;

    const childId = Number(localStorage.getItem('avenora_active_child'));

    if (!childId) return;

    const saved = this.activityProgress.recordCompletion({
      childId,
      activityId: 'story-maker',
      activityName: 'Story Maker',
      category: 'Stories & Listening',
      score: 100,
      totalQuestions: 3,
      correctAnswers: 3,
      incorrectAttempts: 0,
      attempts: 3,
      timeSpentSeconds: Math.floor((Date.now() - this.startedAt) / 1000)
    });

    if (saved) {
      this.completionSaved = true;
    }
  }

  // Select the best available English voice.
  private loadStorytellerVoice(): void {
    if (!this.narrationSupported) return;

    const voices = window.speechSynthesis.getVoices();

    const englishVoices = voices.filter(voice =>
      voice.lang.toLowerCase().startsWith('en')
    );

    const preferredVoice = englishVoices.find(voice =>
      /female|samantha|victoria|karen|zira|susan|aria|jenny|ava|serena/i.test(voice.name)
    );

    this.storytellerVoice = preferredVoice ?? englishVoices[0] ?? null;
  }

  playStory(): void {
    if (!this.narrationSupported || !this.storyCreated || !this.storyParagraphs.length) {
      return;
    }

    if (this.narrationPaused) {
      this.resumeStory();
      return;
    }

    this.stopStory();

    this.narrationRun++;
    this.narrationPlaying = true;
    this.currentParagraphIndex = 0;

    this.loadStorytellerVoice();
    this.speakCurrentParagraph(this.narrationRun);
  }

  private speakCurrentParagraph(run: number): void {
    if (run !== this.narrationRun || !this.narrationSupported) return;

    if (this.currentParagraphIndex >= this.storyParagraphs.length) {
      this.ngZone.run(() => {
        this.narrationPlaying = false;
        this.narrationPaused = false;
        this.currentParagraphIndex = -1;
      });
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      this.storyParagraphs[this.currentParagraphIndex]
    );

    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.12;
    utterance.volume = 1;

    if (this.storytellerVoice) {
      utterance.voice = this.storytellerVoice;
    }

    utterance.onend = () => {
      this.ngZone.run(() => {
        if (run !== this.narrationRun) return;

        this.currentParagraphIndex++;
        this.speakCurrentParagraph(run);
      });
    };

    utterance.onerror = () => {
      this.ngZone.run(() => {
        if (run !== this.narrationRun) return;

        this.narrationPlaying = false;
        this.narrationPaused = false;
        this.currentParagraphIndex = -1;
      });
    };

    window.speechSynthesis.speak(utterance);
  }

  pauseStory(): void {
    if (!this.narrationSupported || !this.narrationPlaying) return;

    window.speechSynthesis.pause();
    this.narrationPaused = true;
    this.narrationPlaying = false;
  }

  resumeStory(): void {
    if (!this.narrationSupported || !this.narrationPaused) return;

    window.speechSynthesis.resume();
    this.narrationPaused = false;
    this.narrationPlaying = true;
  }

  stopStory(): void {
    if (this.narrationSupported) {
      this.narrationRun++;
      window.speechSynthesis.cancel();
    }

    this.narrationPlaying = false;
    this.narrationPaused = false;
    this.currentParagraphIndex = -1;
  }

  replayStory(): void {
    if (!this.storyCreated) return;

    this.stopStory();
    this.playStory();
  }

  restartStory(): void {
    this.stopStory();

    this.currentStep = 0;
    this.storyCreated = false;
    this.selectedCharacter = null;
    this.selectedSetting = null;
    this.selectedAdventure = null;
    this.exitConfirmation = false;

    this.startedAt = Date.now();
    this.completionSaved = false;
  }

  askExit(): void {
    if (this.storyCreated) {
      this.goToExplore();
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
    this.stopStory();
    this.router.navigate(['/explore']);
  }

  ngOnDestroy(): void {
    this.stopStory();
  }
}
