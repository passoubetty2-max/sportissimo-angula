import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router'; // Ajout de Router ici
import { initFlowbite } from 'flowbite'; // Ajout de initFlowbite ici

@Component({
  selector: 'app-layouts',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './layouts.html',
  styleUrls: ['./layouts.css'],
})
export class Layout implements OnInit, AfterViewInit {
  showProfileModal = false; // Variable de controle de l'affichage du modal
  sidebarOpen = false; // Variable de controle de l'affichage de la barre laterale

  currentUser = {
    nom: 'Admin',
    email: 'merite@example.com',
    photo: 'mer.jpg', // URL de l'image de profil
  };

  // Injection du Router dans le constructeur
  constructor(private router: Router) {}

  // --- MÉTHODE AJOUTÉE POUR RÉSOUDRE L'ERREUR ---
  logout() {
    console.log('Utilisateur déconnecté');
    // Si vous avez un service d'authentification, appelez-le ici
    // localStorage.clear(); // Optionnel : pour vider la session
    this.router.navigate(['/login']); // Redirige vers la page login
  }
  // --- FIN DE LA MÉTHODE AJOUTÉE ---
  toggleProfileModal() {
    this.showProfileModal = !this.showProfileModal; // Bascule l'affichage du modal
  }

  updateProfile() {
    console.log('Profil mis à jour', this.currentUser);
    this.showProfileModal = false; // Fermeture du modal
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen; // Bascule l'affichage de la barre laterale
  }

  openSidebar() {
    this.sidebarOpen = true; // Ouverture de la barre laterale
  }

  closeSidebar() {
    this.sidebarOpen = false; // Fermeture de la barre laterale
  }

  ngOnInit(): void {
    initFlowbite(); // Initialisation de Flowbite(Il initialise Flowbite une première fois.)
  }
  //Appelé une fois que le HTML est totalement affiché.//
  //  Le setTimeout est une astuce courante pour forcer Flowbite à détecter les éléments du DOM qui auraient pu être générés dynamiquement.
  ngAfterViewInit(): void {
    // Appelé une fois que le HTML est totalement affiché
    setTimeout(() => {
      initFlowbite();
    });
  }

  onPhotoSelected(event: any) {
    // Traitement de la photo de profil
    const file = event.target.files[0]; // Accès à la photo choisie
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => (this.currentUser.photo = reader.result as string);
      reader.readAsDataURL(file); // Lecture de la photo choisie
    }
  }
}
