import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbonnementShow } from '../../../../models/abonnement/abonnement-show';
import { FormsModule } from '@angular/forms';
import { ApiHub } from '../../../../services/transactions/abonnement/abonnement';
import { finalize } from 'rxjs';
import { Toast } from '../toast/toast';

@Component({
  selector: 'app-historique-abonnement',
  imports: [CommonModule, FormsModule],
  templateUrl:'./historique-abonnement.html',
  styleUrl: './historique-abonnement.css',
})
export class HistoriqueAbonnement {
  
  
  @Output() closed = new EventEmitter<void>();

  abonnements: AbonnementShow[] = [];
  pagination : any;
  dateDebut: string | null = null;
  dateFin: string | null = null;
  user_id = 1;

  toastMessage = signal<string | null>(null);
  toastType = signal<'success' | 'error'>('success');
  isLoading = signal<boolean>(false);
  showHistorique = false;

  constructor(private apihub:ApiHub){}

  ngOnInit(){
    this.loadHistorique();
  }
  

  close() {
    this.closed.emit();
  }

filterByDate() {
  if (this.dateDebut && this.dateFin) {
    const debut = new Date(this.dateDebut);
    const fin = new Date(this.dateFin);

    this.abonnements = this.abonnements.filter(abo => {
      const start = new Date(abo.start_date);
      const end = new Date(abo.end_date);

      return start >= debut && end <= fin;
    });
  }
}



loadHistorique(page: number = 1) {
  this.isLoading.set(true);

  this.apihub.getAbonnements(page)
    .pipe(finalize(() => this.isLoading.set(false)))
    .subscribe({
      next: (response) => {
      
        this.abonnements = response.data.filter(abo => abo.user_id === this.user_id);

        this.pagination = {
          current_page: response.current_page,
          last_page: response.last_page,
          total: response.total
        };
      },
      error: () => {
        this.toastMessage.set('Erreur lors du chargement de l\'historique');
        this.toastType.set('error');
        setTimeout(() => this.toastMessage.set(null), 4000);
      }
    });
}


}
