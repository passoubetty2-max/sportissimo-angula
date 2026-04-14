import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/** * Interface définissant la structure d'un objet Champion.
 * Elle permet d'assurer un typage fort dans toute l'application.
 */
export interface Champion {
  id: number;
  name: string;
  age: number;
  sport: string;
  gender: string;
  attendance: number;
  photo: string;
  birthday: string;
  adresse: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importation des modules nécessaires pour les directives (ngIf/ngFor) et les formulaires
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  // --- ÉTATS (SIGNALS) ---
  // Utilisation des signaux Angular pour une réactivité optimale de l'interface
  parentName = signal<string>('Parent');
  isAddingChild = signal(false); // Contrôle l'affichage du formulaire d'ajout/édition
  editingChampion = signal<Champion | null>(null); // Stocke le champion en cours de modification

  // Liste initiale des champions stockée dans un signal
  champions = signal<Champion[]>([
    {
      id: 1,
      name: 'LUCAS DUBOIS',
      age: 8,
      sport: 'FOOTBALL',
      gender: 'boy',
      attendance: 100,
      photo: '',
      birthday: '',
      adresse: '',
    },
    {
      id: 2,
      name: 'LÉA MARTIN',
      age: 11,
      sport: 'JUDO',
      gender: 'girl',
      attendance: 100,
      photo: '',
      birthday: '',
      adresse: '',
    },
    {
      id: 3,
      name: 'THIM BERNARD',
      age: 5,
      sport: 'BASKET',
      gender: 'boy',
      attendance: 100,
      photo: '',
      birthday: '',
      adresse: '',
    },
    {
      id: 4,
      name: 'SARA PETIT',
      age: 9,
      sport: 'TENNIS',
      gender: 'girl',
      attendance: 100,
      photo: '',
      birthday: '',
      adresse: '',
    },
  ]);

  /**
   * Initialisation du composant : Récupération des données parent depuis le stockage local
   */
  ngOnInit(): void {
    const savedParent = localStorage.getItem('currentParent');

    if (savedParent) {
      try {
        const parentData = JSON.parse(savedParent);
        // Mise à jour du signal avec le nom récupéré
        this.parentName.set(parentData.nom || 'Parent');
      } catch (e) {
        console.error('Erreur de lecture du localStorage', e);
      }
    }
  }

  /**
   * Retourne un émoji correspondant à la discipline sportive
   * @param sport Le nom du sport
   */
  getSportIcon(sport: string): string {
    const s = sport?.toLowerCase() || '';
    if (s.includes('foot')) return '⚽';
    if (s.includes('judo') || s.includes('karat') || s.includes('combat')) return '🥋';
    if (s.includes('basket')) return '🏀';
    if (s.includes('tennis')) return '🎾';
    return '🏆';
  }

  /**
   * Alterne l'affichage du formulaire pour un nouvel ajout
   */
  toggleAddForm() {
    this.editingChampion.set(null); // On s'assure qu'on n'est pas en mode édition
    this.isAddingChild.update((val) => !val);
  }

  /**
   * Prépare le formulaire pour la modification d'un champion existant
   */
  editChampion(champion: Champion) {
    this.editingChampion.set({ ...champion }); // Copie des données pour éviter la mutation directe
    this.isAddingChild.set(true); // Ouvre le formulaire
  }

  /**
   * Supprime un champion de la liste après confirmation
   */
  deleteChampion(id: number) {
    if (confirm(`Supprimer ce champion ?`)) {
      // Filtrage de la liste via la méthode update du signal
      this.champions.update((list) => list.filter((c) => c.id !== id));
    }
  }

  /**
   * Simule l'ouverture des détails d'un champion
   */
  viewDetail(champion: Champion) {
    console.log('Détails du champion :', champion);
    alert('Ouverture du dossier de ' + champion.name);
  }

  /**
   * Gère la soumission du formulaire (Ajout ou Modification)
   */
  onSubmit(event: Event) {
    event.preventDefault(); // Empêche le rechargement de la page
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    // Extraction et formatage des données du formulaire
    const name = ((formData.get('name') as string) || '').toUpperCase();
    const age = Number(formData.get('age'));
    const sport = ((formData.get('sport') as string) || '').toUpperCase();
    const gender = formData.get('gender') as 'boy' | 'girl';

    // Validation simple de l'âge
    if (age < 5) {
      alert("L'âge minimum est de 5 ans.");
      return;
    }

    const currentEdit = this.editingChampion();

    if (currentEdit) {
      // --- MODE MODIFICATION ---
      // On parcourt la liste et on remplace l'élément dont l'ID correspond
      this.champions.update((list) =>
        list.map((c) => (c.id === currentEdit.id ? { ...c, name, age, sport, gender } : c)),
      );
    } else {
      // --- MODE AJOUT ---
      // Création d'un nouvel objet avec un ID unique basé sur le timestamp
      const newChampion: Champion = {
        id: Date.now(),
        name,
        age,
        sport,
        gender,
        attendance: 100,
        photo: '',
        birthday: '',
        adresse: '',
      };
      // Ajout du nouveau champion à la liste existante
      this.champions.update((list) => [...list, newChampion]);
    }

    // Réinitialisation de l'état de l'interface après action
    this.isAddingChild.set(false);
    this.editingChampion.set(null);
    form.reset();
  }
}
