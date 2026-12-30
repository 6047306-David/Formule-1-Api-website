import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { F1Api } from '../f1-api';


@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-standings',
  styleUrl: './standings.css',
  templateUrl: './standings.html',
})
export class Standings {
  private api= inject(F1Api);
  private pageMeta = inject(Meta);

  seasons = signal<any[]>([]);
  year = signal('2024');
  drivers = signal<any[]>([]);
  constructors = signal<any[]>([]);
  tab = signal<'coureurs' | 'teams'>('coureurs');

  constructor() {
    this.api.getSeasons().subscribe(data => this.seasons.set(data));
    this.loadStandings(this.year());
    }
    loadStandings(year: string){
      this.year.set(year);
      this.pageMeta.updateTag({
        name: 'description',
        content: `Bekijk de Formule 1-wereldkampioenschapsstanden voor coureurs en teams in ${year}.`,
      });

      this.api.getDriverStandings(+year).subscribe(data => {
        console.log('coureurs', data);
        this.drivers.set(data);
      });

      this.api.getConstructorStandings(+year).subscribe(data => {
        console.log('teams', data);
        this.constructors.set(data);
      });
    }
 }


