
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface ChildProfile {
  id: number;
  name: string;
  age: number;
  avatar: string;
  createdAt: string;
}

@Component({
  selector: 'app-parent-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './parent-dashboard.html',
  styleUrl: './parent-dashboard.scss',
})
export class ParentDashboard implements OnInit {
  parentName = 'Parent';
  activePage = 'overview';

  child: ChildProfile | null = null;

  stats = [
    {
      label: 'Activities completed',
      value: '24',
      detail: 'Learning adventures',
      icon: '✦',
      color: 'sage',
    },
    {
      label: 'Learning time',
      value: '3.5 hrs',
      detail: 'Across all activities',
      icon: '◷',
      color: 'peach',
    },
    {
      label: 'Current streak',
      value: '5 days',
      detail: 'Keep the momentum!',
      icon: '🔥',
      color: 'yellow',
    },
  ];

  recentActivities = [
    {
      title: 'Count the Stars',
      category: 'Numbers',
      date: 'Today',
      score: 'Completed',
      icon: '⭐',
      color: 'yellow',
    },
    {
      title: 'Letter Safari',
      category: 'Literacy',
      date: 'Yesterday',
      score: 'Completed',
      icon: '🔤',
      color: 'peach',
    },
    {
      title: 'Shape Builder',
      category: 'Shapes',
      date: 'Yesterday',
      score: 'Completed',
      icon: '🔷',
      color: 'blue',
    },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const savedSession = localStorage.getItem('avenora_demo_session');

    if (!savedSession) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      const session = JSON.parse(savedSession);
      this.parentName = session.parentName || 'Parent';
    } catch {
      localStorage.removeItem('avenora_demo_session');
      this.router.navigate(['/login']);
      return;
    }

    this.loadActiveChild();
  }

  loadActiveChild(): void {
    const savedProfiles = localStorage.getItem('avenora_demo_children');
    const activeChildId = localStorage.getItem('avenora_active_child');

    this.child = null;

    if (!savedProfiles) {
      return;
    }

    try {
      const profiles: ChildProfile[] = JSON.parse(savedProfiles);

      if (!Array.isArray(profiles) || profiles.length === 0) {
        return;
      }

      // Find the currently selected child.
      if (activeChildId) {
        this.child =
          profiles.find(
            (profile) => profile.id === Number(activeChildId),
          ) ?? null;
      }

      // If the saved selection is missing or invalid,
      // use the first available child.
      if (!this.child) {
        this.child = profiles[0];
        localStorage.setItem(
          'avenora_active_child',
          String(this.child.id),
        );
      }
    } catch {
      console.error('Unable to load child profiles.');
      this.child = null;
    }
  }

  logout(): void {
    localStorage.removeItem('avenora_demo_session');
    this.router.navigate(['/login']);
  }
}
