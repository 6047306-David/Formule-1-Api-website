import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-seasons',
  styleUrl: './seasons.css',
  templateUrl: './seasons.html',
})
export class Seasons {
  private api = inject(F1Api);
  private pageMeta = inject(Meta);

  seasons = signal<any[]>([]);
  races = signal<any[]>([]);
  winners = signal<Record<string, string>>({});
  year = signal('2024');

constructor(){
  this.pageMeta.updateTag({
    name: 'description',
    content: 'Bekijk Formule 1-races per seizoen, met uitslagen en racewinnaars.',
  });
  this.api.getSeasons().subscribe(data => this.seasons.set(data));
  this.loadRaces(this.year());
}
loadRaces(year: string) {
    this.year.set(year);
    this.winners.set({});
    this.pageMeta.updateTag({
      name: 'description',
      content: `Bekijk de Formule 1-races, uitslagen en winnaars van seizoen ${year}.`,
    });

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
