import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // Ajout de RouterModule ici
import { AuthService } from '../../services/login.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule], // Ajout de RouterModule dans les imports
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  loading = false;
  error = '';

  imagePreview: string | null = null;

  private router = inject(Router);

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        this.error = 'Veuillez sélectionner une image valide.';
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };

      reader.readAsDataURL(file);
    }
  }
  loginuser = inject(AuthService);

onSubmit() {
  this.error = '';
  this.loading = true;
  alert('Connexion en cours...');

  this.loginuser.login({
    email: this.email,
    password: this.password
  }).subscribe({
    next: (data) => {
      console.log(data);
    localStorage.setItem('token', data.token ?? '');
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      alert('pas de compte trouvé');
      console.error(err);
    }
  });
}
       
      
      // this.loading = false;
    // }, 800);
  }

