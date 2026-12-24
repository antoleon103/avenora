
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  menuOpen = false;

  constructor(private router: Router) {}

  closeMenu(): void {
    this.menuOpen = false;
  }

  goToExplore(): void {
    this.closeMenu();
    this.router.navigate(['/explore']);
  }
}
