import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityModel, ActivityResponse } from '../../Models/activity';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  private apiUrl = 'http://127.0.0.1:8000/api';

  private headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

  // =========================
  // ACTIVITIES
  // =========================

  // READ ALL
  getActivities(): Observable<ActivityResponse<any[]>> {
    return this.http.get<ActivityResponse<any[]>>(`${this.apiUrl}/activities`);
  }

  // READ ONE
  getActivity(id: number): Observable<ActivityResponse<any>> {
    return this.http.get<ActivityResponse<any>>(`${this.apiUrl}/activities/${id}`);
  }

  // CREATE
  createActivity(activity: ActivityModel): Observable<ActivityModel> {
    return this.http.post<ActivityModel>(
      `${this.apiUrl}/activities`,
      activity,
      { headers: this.headers }
    );
  }

  // UPDATE
  updateActivity(id: number, activity: ActivityModel): Observable<ActivityModel> {
    return this.http.put<ActivityModel>(
      `${this.apiUrl}/activities/${id}`,
      activity,
      { headers: this.headers }
    );
  }

  // DELETE
  deleteActivity(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/activities/${id}`);
  }

  // =========================
  // TERRAINS
  // =========================

  getTerrains(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/terrains`);
  }
}