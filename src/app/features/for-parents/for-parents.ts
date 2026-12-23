
import {
  AfterViewInit,
  Component,
  OnDestroy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-for-parents',
  standalone: true,
  imports: [Header, Footer, RouterLink],
  templateUrl: './for-parents.html',
  styleUrl: './for-parents.scss',
})
export class ForParents implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  ngAfterViewInit(): void {
    this.animationContext = gsap.context(() => {
      // Hero entrance
      gsap.from('.parents-hero-content > *', {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Floating letters
      gsap.to('.floating-letter', {
        y: -22,
        rotate: 8,
        duration: 2.2,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Floating numbers and shapes
      gsap.to('.floating-shape', {
        y: -18,
        rotate: 20,
        duration: 2.8,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Section headings
      gsap.utils.toArray<HTMLElement>('.reveal-heading').forEach((element) => {
        gsap.from(element, {
          y: 45,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Cards appear one after another
      gsap.utils.toArray<HTMLElement>('.reveal-card-group').forEach((group) => {
        gsap.from(group.children, {
          y: 45,
          opacity: 0,
          scale: 0.96,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 82%',
            once: true,
          },
        });
      });

      // Letters enter as their section appears
      gsap.from('.learning-letter', {
        y: 65,
        opacity: 0,
        rotate: () => gsap.utils.random(-25, 25),
        scale: 0.5,
        duration: 0.8,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.learning-world',
          start: 'top 75%',
          once: true,
        },
      });

      // Steps reveal
      gsap.from('.journey-step', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-grid',
          start: 'top 80%',
          once: true,
        },
      });

      // Progress ring animation
      gsap.fromTo(
        '.progress-ring-circle',
        { strokeDashoffset: 283 },
        {
          strokeDashoffset: 85,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.dashboard-preview',
            start: 'top 75%',
            once: true,
          },
        }
      );
    });
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
