import { Component, OnInit, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Footer } from "../footer/footer";

interface Activity {
  name: string;
  image: string;
}

@Component({
  selector: 'app-vitrines',
  standalone: true,
  imports: [CommonModule, RouterLink, Footer],
  templateUrl: './vitrines.html',
  styleUrls: ['./vitrines.css'],
})
export class VitrineComponent implements OnInit {
  isNavbarScrolled = false;
  heroVisible = false;
  activitiesHeaderVisible = false;
  activitiesVisible = false;
  parentsVisible = false;

  @ViewChild('heroSection') heroSection!: ElementRef;
  @ViewChild('activitiesSection') activitiesSection!: ElementRef;
  @ViewChild('parentsSection') parentsSection!: ElementRef;

  activities: Activity[] = [
    { name: 'Football', image: 'assets/soccer.jpg' },
    { name: 'Basketball', image: 'assets/bask.png' },
    { name: 'football femmes', image: 'assets/team.jpg' }, // Image générique pour la natation
    { name: 'Athlétisme', image: 'assets/training.jpg' }, // Image générique pour l'athlétisme
    { name: 'Tennis', image: 'assets/tennis (3).jpg' },
    { name: 'Judo', image: 'assets/activity-karate.png' },
    { name: 'Gymnastique', image: 'assets/gymnastics (3).jpg' },
    { name: 'karate', image: 'assets/karate.png' },
    { name: 'natation', image: 'assets/natation.png' },
    { name: 'self', image: 'assets/self.png' },
    { name: 'karate', image: 'assets/karate.png' },
    { name: 'natation', image: 'assets/natation.png' },

    // Ajoutez d'autres activités ici avec leurs images
  ];

  constructor() {}

  ngOnInit(): void {
    // Initialiser les animations après un court délai
    setTimeout(() => {
      this.heroVisible = true;
    }, 100);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Effet de la navbar au scroll
    this.isNavbarScrolled = window.scrollY > 50;

    // Animations au scroll pour les sections
    this.checkVisibility(this.activitiesSection, 'activitiesHeaderVisible', 'activitiesVisible');
    this.checkVisibility(this.parentsSection, 'parentsVisible');
  }

  checkVisibility(section: ElementRef, ...visibilityProps: string[]) {
    if (section) {
      const rect = section.nativeElement.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100 && rect.bottom >= 0;
      visibilityProps.forEach((prop) => {
        if (isVisible && !(this as any)[prop]) {
          (this as any)[prop] = true;
        }
      });
    }
  }

  scrollToActivities() {
    this.activitiesSection.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }

  // Méthodes pour les formulaires de connexion/inscription (à implémenter)
  onLoginSubmit(event: Event) {
    event.preventDefault();
    console.log('Login form submitted');
    // Logique de connexion ici
  }

  onRegisterSubmit(event: Event) {
    event.preventDefault();
    console.log('Register form submitted');
    // Logique d'inscription ici
  }
}
