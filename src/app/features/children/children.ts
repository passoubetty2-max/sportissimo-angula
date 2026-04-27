import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ActivatedRoute } from '@angular/router';

export interface Child {
  id: number;
  name: string;
  age: number;
  sport: string;
  gender: 'boy' | 'girl';
  attendance: number;
  photo?: string; // Optionnel
}

@Component({
  selector: 'app-children',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './children.html',
  styleUrls: ['./children.css']
})
export class Children implements OnInit {
  private route = inject(ActivatedRoute);

  children: Child[] = [
    { id: 1, name: 'fidele', age: 8, sport: 'FOOTBALL', gender: 'boy', attendance: 100 },
    { id: 2, name: 'andre', age: 11, sport: 'JUDO', gender: 'girl', attendance: 100 },
    { id: 3, name: 'THIM ', age: 5, sport: 'BASKET', gender: 'boy', attendance: 100 },
    { id: 4, name: 'SARA ', age: 9, sport: 'TENNIS', gender: 'girl', attendance: 100 }
  ];

  selectedChild: Child | null = null;

  ngOnInit(): void {
    // Permet d'ouvrir un enfant directement via l'URL si besoin
    this.route.params.subscribe(params => {
      const id = +params['id']; 
      if (id) {
        const child = this.children.find(c => c.id === id);
        if (child) this.selectedChild = child;
      }
    });
  }

  openDossier(child: Child): void {
    this.selectedChild = child;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeDossier(): void {
    this.selectedChild = null;
  }
}