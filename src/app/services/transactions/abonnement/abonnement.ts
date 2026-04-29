import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Abonnement } from '../../../models/abonnement/abonnement';
import { PaginatedResponse } from '../../../models/abonnement/paginated-response';
import { AbonnementShow } from '../../../models/abonnement/abonnement-show';



@Injectable({
  providedIn: 'root',
})

export class ApiHub {

  private baseUrl = `${environment.apiUrl}/abonnement`;

  constructor(private http:HttpClient){}

    //GET
getAbonnements(page: number = 1): Observable<PaginatedResponse<AbonnementShow>> {
  return this.http.get<PaginatedResponse<AbonnementShow>>(`${this.baseUrl}?page=${page}`);
}

  // POST
  createAbonnement(data: Abonnement): Observable<Abonnement> {
    return this.http.post<Abonnement>(this.baseUrl, data);
  }


}
