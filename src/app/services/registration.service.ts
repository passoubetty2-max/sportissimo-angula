import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

// Le décorateur Injectable permet d'injecter ce service dans toute l'application
@Injectable({
  providedIn: 'root', // rend le service disponible globalement
})
export class RegistrationService {

  // URL de l'API backend pour gérer les parents
  private apiUrl = '/api/parants';

  // Injection du service HttpClient pour faire des requêtes HTTP
  constructor(private http: HttpClient) {}

  /**
   * Méthode pour enregistrer un parent
   * @param formData données envoyées sous forme de FormData (utile pour fichiers ou formulaires complexes)
   * @returns Observable contenant la réponse du serveur
   */
  registerParent(formData: FormData): Observable<any> {

    // Définition des headers HTTP
    const headers = new HttpHeaders({
      Accept: 'application/json', // on attend une réponse JSON du serveur
    });

    // Envoi d'une requête POST vers l'API
    return this.http.post<any>(this.apiUrl, formData, { headers });
  }

  /**
   * Méthode pour récupérer la liste des parents
   * @returns Observable contenant les données récupérées
   */
  getParents(): Observable<any> {

    return this.http.get(this.apiUrl, {

      // Définition des headers pour la requête GET
      headers: new HttpHeaders({
        Accept: 'application/json, text/plain, */*', // accepte plusieurs formats de réponse
      }),

      // Indique que la réponse attendue est au format JSON
      responseType: 'json' as 'json',
    });
  }
}