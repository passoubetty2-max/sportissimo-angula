import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiHub } from '../../../../services/transactions/abonnement/abonnement';
import { Abonnement } from '../../../../models/abonnement/abonnement';
import { Toast } from "../toast/toast";
import { finalize } from 'rxjs';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal';
import { RouterModule, Router } from '@angular/router';
import { HistoriqueAbonnement } from '../historique-abonnement/historique-abonnement';
import { AbonnementShow } from '../../../../models/abonnement/abonnement-show';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [CommonModule, FormsModule, Toast, ConfirmationModalComponent, RouterModule, HistoriqueAbonnement],
  templateUrl: './abonnement.html',
  styleUrl: './abonnement.css',
})
export class Paiement {

  selectedMethod: string = 'mobile';
  selectedCountry: string = 'DRC';
  prefix: string = '+243';
  devise: string = 'CDF';

  user_id: number = 1;
  phone = signal('');
  montant: number = 150000;
  nbre_mois: number = 0;
  total: number = 0;
  showModal = false;
  showHistorique = false;
  abonnements: AbonnementShow[] = [];
  pagination:any;
 
  selectMethod(method: string) {
    this.selectedMethod = method;
  }

  toastMessage = signal<string | null>(null);
  toastType = signal<'success' | 'error'>('success');
  isLoading = signal<boolean>(false);

  constructor(private apihub:ApiHub){}

   selectCountry(country: string) {
  this.selectedCountry = country;
  switch (country) {
    case 'DRC':   // <-- harmonisé
      this.prefix = '+243';
      this.devise = 'CDF';
      this.montant = 150000;
      break;
    case 'Uganda':
      this.prefix = '+256';
      this.devise = 'UGX';
      this.montant = 237135;
      break;
    case 'Kenya':
      this.prefix = '+254';
      this.devise = 'KES';
      this.montant = 8236;
      break;
  }
}

    incrementMonths() {
    this.nbre_mois++;
    this.updateTotal();
  }

  decrementMonths() {
    if (this.nbre_mois > 1) {
      this.nbre_mois--;
      this.updateTotal();
    }
  }

  updateTotal() {
    this.total = this.montant * this.nbre_mois;
  }


confirmerRecharge() {
  this.isLoading.set(false);

  if (this.nbre_mois <= 0 && !this.phone() || this.phone().trim() === '') {
    this.toastMessage.set('Veuillez compléter vos informations.');
    this.toastType.set('error');
    setTimeout(() => this.toastMessage.set(null), 4000);
    return;
  }

  
  this.showModal = true;
}

onPhoneinput(event:Event): void{
  const input = event.target as HTMLInputElement;
  const cleaned = input.value.replace(/\D/g, '').slice(0, 9);

  this.phone.set(cleaned);
  input.value = cleaned;


}


onModalResult(result: boolean) {
  this.showModal = false;
  if (!result) return;

  const abonnement: Abonnement = {
    user_id: this.user_id,
    phone: this.phone(),
    montant: this.total,
    devise: this.devise,
    pays: this.selectedCountry,
    nbre_mois: this.nbre_mois
  };

  this.isLoading.set(true);

  this.apihub.createAbonnement(abonnement)
    .pipe(finalize(() => this.isLoading.set(false)))
    .subscribe({
      next: () => {
        this.toastMessage.set('Abonnement renouvelé avec succès !');
        this.toastType.set('success');
        setTimeout(() => this.toastMessage.set(null), 4000);
      },
      error: () => {
        this.toastMessage.set('Une erreur est survenue lors du traitement');
        this.toastType.set('error');
        setTimeout(() => this.toastMessage.set(null), 4000);
      }
    });
}

loadHistorique(page: number = 1) {
  this.showHistorique = true;
  
}



}
