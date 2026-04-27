import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './abonnement.html',
  styleUrl: './abonnement.css',
})
export class Paiement {
  // État de la vue
  showRecharge: boolean = false;

  // Données du formulaire
  montantSelectionne: number | null = null;
  numeroTelephone: string = '';

  /**
   * Bascule l'affichage entre le bouton et le formulaire
   */
  toggleRecharge(status: boolean) {
    this.showRecharge = status;
    // Réinitialise si on ferme le formulaire
    if (!status) {
      this.montantSelectionne = null;
      this.numeroTelephone = '';
    }
  }

  /**
   * Appelé lors du clic sur le bouton final
   */
  confirmerPaiement() {
    if (this.montantSelectionne && this.numeroTelephone) {
      console.log('Traitement du paiement de:', this.montantSelectionne, 'FC');
      console.log('Vers le numéro:', this.numeroTelephone);
      // Ici, tu ajouterais ton appel à ton Service de Paiement (API)
      alert(`Recharge de ${this.montantSelectionne} FC en cours...`);
    } else {
      alert('Veuillez remplir tous les champs');
    }
  }
}
