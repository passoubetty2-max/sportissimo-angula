import { Component, OnInit, signal } from '@angular/core';
import { Router,  RouterModule } from '@angular/router';
import { ActivityService } from '../../../services/activity-service/activity';
import { ActivityModel, TerrainModel } from '../../../Models/activity';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';



@Component({
    selector: 'app-activity-form',
    standalone: true,
    imports: [RouterModule, FormsModule, CommonModule],
    templateUrl: './activity-form.html',
    styleUrls: ['./activity-form.css'],
})
export class ActivityForm {

  isLoading = signal(false);

            name: string = '';
            description: string = '';
            date_debut: string = '';
            date_fin: string = '';
            terrains = signal<TerrainModel[]>([]);
                            selectedTerrainNames: string[] = [];

  activites: any[] = [];

  constructor(
            private activityService: ActivityService,
            private router: Router
  ) {}

  
  loadActivities() {
            this.activityService.getActivities().subscribe({
                    next: (data: any) => {
                    this.activites = data;
              },
      error: (err) => {
        console.error('Erreur chargement activités', err);
      }
    });
  }

  createActivity() {
    this.isLoading.set(true);

    const activity: ActivityModel = {
      name: this.name,
      description: this.description,
      date_debut: this.date_debut,
      date_fin: this.date_fin,
      terrains: this.terrains(),
    };


    this.activityService.createActivity(activity)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: () => {
          console.log('Activité créée avec succès');
          this.router.navigate(['/']);

          this.loadActivities();
          this.resetForm();

        },
        error: (err) => {
          console.error('Erreur création activité', err);
        }
      });
  }

  resetForm() {
    this.name = '';
    this.description = '';
    this.date_debut = '';
    this.date_fin = '';
    this.terrains = signal<TerrainModel[]>([]);
  }
}
