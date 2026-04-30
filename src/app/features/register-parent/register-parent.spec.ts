import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private apiUrl = '/api/registrations';

  constructor(private http: HttpClient) {}

  registerUser(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data).pipe(
      timeout(30000),
      catchError(error => {
        let errorMessage = error.message || 'Une erreur est survenue';
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}