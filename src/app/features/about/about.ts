
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [Header, RouterLink, Footer],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
