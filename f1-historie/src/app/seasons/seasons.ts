import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-seasons',
  styleUrl: './seasons.css',
  templateUrl: './seasons.html',
})
export class Seasons {
  private api = inject(F1Api);

  seasons = signal<any[]>([]);
  races = signal<any[]>([]);
  winners = signal<Record<string, string>>({});
  year = signal('2024');

constructor(){
  this.api.getSeasons().subscribe(data => this.seasons.set(data));
  this.loadRaces(this.year());
}
loadRaces(year: string) {
    this.year.set(year);
    this.winners.set({});

      this.api.getRaces(+year).subscribe(data => {
        console.log('races', data);
        this.races.set(data);
      });

      this.api.getResults(+year).subscribe(results => {
        const winners: Record<string, string> ={};
        for (const result of results) {
          if (result.position === '1') {
            winners[result.raceid] = result.forename + ' ' +  result.surname;
          }
        }
        console.log('winnaars', winners);
        this.winners.set(winners);
      })
    }
}
