import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendrier',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendrier.html',
})
export class Calendrier {
  // La date de référence pour l'affichage (Signal)
  viewDate = signal(new Date());
  daysOfWeek = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  // Calcul automatique de la grille de jours
  calendarDays = computed(() => {
    const date = this.viewDate();
    const month = date.getMonth();
    const year = date.getFullYear();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const days = [];

    // Calcul du décalage (Lundi = 0, Dimanche = 6)
    let startDay = firstDayOfMonth.getDay();
    startDay = startDay === 0 ? 6 : startDay - 1;

    // Ajout des jours vides du mois précédent pour l'alignement
    for (let i = 0; i < startDay; i++) {
      days.push({ day: null, isToday: false });
    }

    // Ajout des jours du mois en cours
    const today = new Date();
    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
      days.push({
        day: i,
        isToday:
          i === today.getDate() && month === today.getMonth() && year === today.getFullYear(),
      });
    }
    return days;
  });

  // Formate le nom du mois pour le titre
  getMonthName(): string {
    return this.viewDate().toLocaleString('fr-FR', { month: 'long', year: 'numeric' });
  }

  // Fonctions de navigation
  nextMonth() {
    const current = this.viewDate();
    this.viewDate.set(new Date(current.getFullYear(), current.getMonth() + 1, 1));
  }

  previousMonth() {
    const current = this.viewDate();
    this.viewDate.set(new Date(current.getFullYear(), current.getMonth() - 1, 1));
  }
}
