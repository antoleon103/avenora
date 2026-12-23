
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../shared/components/header/header';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    this.animationContext = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-content > *', {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.hero-world', {
        y: 35,
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Learning section heading
      gsap.from('.section-heading > *', {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.section-heading',
          start: 'top 85%',
          once: true,
        },
      });

      // Cards reveal one after another
      gsap.from('.journey-card', {
        y: 55,
        opacity: 0,
        rotateX: 8,
        scale: 0.96,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // Parent section
      gsap.from('.parent-art', {
        x: -45,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.parent-section',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.parent-content > *', {
        x: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.parent-section',
          start: 'top 78%',
          once: true,
        },
      });

      // Closing section
      gsap.from('.closing-section > *', {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.closing-section',
          start: 'top 85%',
          once: true,
        },
      });

      // Gentle decorative movement
      gsap.to('.sparkle', {
        y: -12,
        rotation: 18,
        duration: 2.5,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
