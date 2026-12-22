import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink],
  selector: 'app-seasons',
  styleUrl: './seasons.css',
  templateUrl: './seasons.html',
})
export class Seasons {
  private api = inject(F1Api);

  seasons = signal<any[]>([]);
  races = signal<any[]>([]);
  year = signal('2024');

constructor(){
  this.api.getSeasons().subscribe(data => this.seasons.set(data));
  this.loadRaces(this.year());
}
loadRaces(year: string) {
    this.year.set(year);
      this.api.getRaces(+year).subscribe(data => {
        console.log('races', data);
        this.races.set(data);
      });
    }
}
