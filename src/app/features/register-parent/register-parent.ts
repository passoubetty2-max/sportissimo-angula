import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RegistrationService } from '../../services/registration.service';

@Component({
  selector: 'app-register-parent',
  standalone: true, // composant standalone (pas besoin de module)
  imports: [CommonModule, ReactiveFormsModule], // modules utilisés dans le template
  templateUrl: './register-parent.html',
})
export class RegisterParent implements OnInit {
  // Formulaire principal
  form!: FormGroup;

  // Etats UI
  isSubmitting = false; // indique si la requête est en cours
  errorMessage: string = ''; // message d'erreur affiché
  successMessage: string = ''; // message de succès

  // Gestion image
  selectedFile: File | null = null; // fichier sélectionné
  imagePreview: string | null = null; // preview de l'image

  constructor(
    private fb: FormBuilder, // pour construire le formulaire
    private router: Router, // navigation
    private registrationService: RegistrationService, // appel API
    private cdr: ChangeDetectorRef, // forcer refresh vue si besoin
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire avec validations
    this.form = this.fb.group(
      {
        name: ['', [Validators.required]],

        first_name: ['', [Validators.required, Validators.minLength(2)]],

        adress: ['', [Validators.required]],

        genre: ['', [Validators.required]],

        phone_number: [
          '',
          [
            Validators.required,
            // format RDC : +243XXXXXXXXX ou 0XXXXXXXXX
            Validators.pattern(/^(?:\+243|0)[0-9]{9}$/),
          ],
        ],

        email: ['', [Validators.required, Validators.email]],

        password: ['', [Validators.required, Validators.minLength(6)]],

        confirm_password: ['', [Validators.required]],

        image_url: [null], // champ facultatif
      },
      {
        validators: this.passwordMatchValidator, // validation globale
      },
    );
  }

  // VALIDATEURS PERSONNALISÉS

  /**
   * Vérifie que password === confirm_password
   */
  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirm_password')?.value
      ? null
      : { mismatch: true }; // erreur si non égaux
  }

  // GESTION IMAGE

  /**
   * Lors de la sélection d'un fichier image
   */
  onFileSelected(event: any) {
    const file = event.target.files?.[0];

    if (file) {
      // Vérification taille (max 2Mo)
      if (file.size > 2 * 1024 * 1024) {
        this.errorMessage = "L'image est trop lourde (max 2Mo)";
        return;
      }

      this.selectedFile = file;

      // Génère une preview pour affichage
      this.imagePreview = URL.createObjectURL(file);

      // Force Angular à détecter les changements (utile parfois)
      this.cdr.detectChanges();
    }
  }

  //SOUMISSION

  /**
   * Envoi du formulaire au backend
   */
  onRegisterParent() {
    // Marque tous les champs comme touchés (affiche les erreurs)
    this.form.markAllAsTouched();

    // Vérifie validité
    if (this.form.invalid) {
      this.errorMessage = 'Veuillez corriger les erreurs dans le formulaire.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const data = this.form.value;

    // Création du FormData pour envoyer fichiers + données
    const formData = new FormData();

    // Ajout des champs texte
    formData.append('name', data.name);
    formData.append('first_name', data.first_name);
    formData.append('adress', data.adress);
    formData.append('genre', data.genre);
    formData.append('phone_number', data.phone_number);
    formData.append('email', data.email);
    formData.append('password', data.password);

    // IMPORTANT pour Laravel
    formData.append('password_confirmation', data.confirm_password);

    // Ajout image si présente
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    // Debug : afficher ce qui est envoyé
    console.log('DATA SENT:');
    formData.forEach((value, key) => console.log(key, value));

    // Appel API
    this.registrationService.registerParent(formData).subscribe({
      //SUCCESS
      next: (res) => {
        console.log(res);

        // Sauvegarde en local
        localStorage.setItem('currentParent', JSON.stringify(res));

        this.successMessage = 'Votre compte a été créé avec succès !';
        this.isSubmitting = false;

        // Redirection après 1 seconde
        setTimeout(() => this.router.navigate(['/dashboard']), 1000);
      },

      //  ERREURS
      error: (err) => {
        this.isSubmitting = false;

        console.log('FULL ERROR:', err);
        console.log('ERROR BODY:', err.error);

        // Erreurs validation Laravel
        if (err.status === 422) {
          if (err.error?.errors) {
            const messages = Object.values(err.error.errors).flat();
            this.errorMessage = messages.join(' | ');
          } else if (err.error?.message) {
            this.errorMessage = err.error.message;
          } else {
            this.errorMessage = 'Erreur de validation (422)';
          }

          // Mauvaise requête
        } else if (err.status === 400) {
          this.errorMessage = 'Requête invalide (400) - Vérifie les champs envoyés.';

          // Autres erreurs serveur
        } else {
          this.errorMessage = 'Erreur serveur.';
        }
      },
    });
  }
}
