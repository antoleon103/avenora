
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Adventure {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  emoji: string;
  world: string;
  age: string;
  duration: string;
  skill: string;
  theme: string;
  available: boolean;
  featured?: boolean;
}

@Component({
  selector: 'app-number-trail-adventures',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number-trail-adventures.html',
  styleUrl: './number-trail-adventures.scss'
})
export class NumberTrailAdventures {

  adventures: Adventure[] = [
    {
      id: 1,
      name: 'Flower Meadow',
      subtitle: 'A little counting adventure',
      description: 'Explore a beautiful meadow, find colourful flowers and count them all!',
      emoji: '🌸',
      world: 'The Blooming Meadow',
      age: '5–6 years',
      duration: '7 min',
      skill: 'Counting',
      theme: 'meadow',
      available: true,
      featured: true
    },
    {
      id: 2,
      name: 'Apple Orchard',
      subtitle: 'A harvest full of numbers',
      description: 'Discover a magical orchard and help collect the right number of apples.',
      emoji: '🍎',
      world: 'The Apple Valley',
      age: '5–6 years',
      duration: '8 min',
      skill: 'Number recognition',
      theme: 'orchard',
      available: false
    },
    {
      id: 3,
      name: 'Butterfly Garden',
      subtitle: 'Follow the fluttering numbers',
      description: 'Follow beautiful butterflies and discover patterns hidden in the garden.',
      emoji: '🦋',
      world: 'The Flutter Garden',
      age: '6–7 years',
      duration: '8 min',
      skill: 'Number patterns',
      theme: 'butterfly',
      available: false
    },
    {
      id: 4,
      name: 'Starry Sky',
      subtitle: 'A journey among the stars',
      description: 'Travel through the night sky and solve little number challenges.',
      emoji: '⭐',
      world: 'The Dreamy Galaxy',
      age: '6–8 years',
      duration: '10 min',
      skill: 'Number sequences',
      theme: 'starry',
      available: false
    }
  ];

  constructor(private router: Router) {}

  openAdventure(adventure: Adventure): void {
    if (!adventure.available) {
      return;
    }

    if (adventure.id === 1) {
      this.router.navigate(['/activity/number-trail/flower-meadow']);
    }
  }

  goBack(): void {
    this.router.navigate(['/explore']);
  }
}
