import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Abonnement } from '../../../models/abonnement/abonnement';



@Injectable({
  providedIn: 'root',
})

export class ApiHub {

  private baseUrl = `${environment.apiUrl}/abonnement`;

  constructor(private http:HttpClient){}


  // POST
  createAbonnement(data: Abonnement): Observable<Abonnement> {
    return this.http.post<Abonnement>(this.baseUrl, data);
  }


}
