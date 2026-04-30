import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = '/api/login'; // Endpoint pour la connexion

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<UserModel>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });

    return this.http.post<UserModel>(this.apiUrl, credentials, { headers });
  }
} 