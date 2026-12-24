
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface ChildProfile {
  id: number;
  name: string;
  age: number;
  avatar: string;
  createdAt: string;
}

@Component({
  selector: 'app-child-profiles',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './child-profiles.html',
  styleUrl: './child-profiles.scss',
})
export class ChildProfiles implements OnInit {
  profiles: ChildProfile[] = [];
  selectedProfileId: number | null = null;

  showForm = false;
  isEditing = false;
  editingId: number | null = null;
  errorMessage = '';

  childName = '';
  childAge: number | null = null;
  selectedAvatar = '🦊';

  readonly avatars = ['🦊', '🐻', '🐼', '🦁', '🐰', '🐸', '🐱', '🦄'];

  private readonly storageKey = 'avenora_demo_children';
  private readonly selectedKey = 'avenora_active_child';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const session = localStorage.getItem('avenora_demo_session');

    if (!session) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadProfiles();
  }

  get selectedProfile(): ChildProfile | undefined {
    return this.profiles.find(
      (profile) => profile.id === this.selectedProfileId,
    );
  }

  loadProfiles(): void {
    try {
      this.profiles = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]',
      );

      const savedSelection = Number(
        localStorage.getItem(this.selectedKey),
      );

      this.selectedProfileId = this.profiles.some(
        (profile) => profile.id === savedSelection,
      )
        ? savedSelection
        : this.profiles[0]?.id ?? null;

      if (this.selectedProfileId !== null) {
        localStorage.setItem(
          this.selectedKey,
          String(this.selectedProfileId),
        );
      }
    } catch {
      this.profiles = [];
      this.selectedProfileId = null;
    }
  }

  openAddForm(): void {
    this.resetForm();
    this.showForm = true;
  }

  openEditForm(profile: ChildProfile): void {
    this.isEditing = true;
    this.editingId = profile.id;
    this.childName = profile.name;
    this.childAge = profile.age;
    this.selectedAvatar = profile.avatar;
    this.errorMessage = '';
    this.showForm = true;
  }

  saveProfile(): void {
    this.errorMessage = '';

    const name = this.childName.trim();

    if (!name) {
      this.errorMessage = 'Please enter your child’s name.';
      return;
    }

    if (
      this.childAge === null ||
      !Number.isInteger(this.childAge) ||
      this.childAge < 3 ||
      this.childAge > 8
    ) {
      this.errorMessage = 'Please select an age between 3 and 8.';
      return;
    }

    if (this.isEditing && this.editingId !== null) {
      this.profiles = this.profiles.map((profile) =>
        profile.id === this.editingId
          ? {
              ...profile,
              name,
              age: this.childAge!,
              avatar: this.selectedAvatar,
            }
          : profile,
      );
    } else {
      const newProfile: ChildProfile = {
        id: Date.now(),
        name,
        age: this.childAge,
        avatar: this.selectedAvatar,
        createdAt: new Date().toISOString(),
      };

      this.profiles = [...this.profiles, newProfile];
      this.selectedProfileId = newProfile.id;

      localStorage.setItem(
        this.selectedKey,
        String(newProfile.id),
      );
    }

    this.saveProfiles();
    this.showForm = false;
    this.resetForm();
  }

  selectProfile(profile: ChildProfile): void {
    this.selectedProfileId = profile.id;

    localStorage.setItem(
      this.selectedKey,
      String(profile.id),
    );
  }

  deleteProfile(profile: ChildProfile): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${profile.name}'s profile?`,
    );

    if (!confirmed) return;

    this.profiles = this.profiles.filter(
      (item) => item.id !== profile.id,
    );

    if (this.selectedProfileId === profile.id) {
      this.selectedProfileId = this.profiles[0]?.id ?? null;
    }

    if (this.selectedProfileId !== null) {
      localStorage.setItem(
        this.selectedKey,
        String(this.selectedProfileId),
      );
    } else {
      localStorage.removeItem(this.selectedKey);
    }

    this.saveProfiles();
  }

  cancelForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  private saveProfiles(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.profiles),
    );
  }

  private resetForm(): void {
    this.childName = '';
    this.childAge = null;
    this.selectedAvatar = '🦊';
    this.isEditing = false;
    this.editingId = null;
    this.errorMessage = '';
  }
}
