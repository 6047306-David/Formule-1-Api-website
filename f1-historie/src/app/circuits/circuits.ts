import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { forkJoin } from 'rxjs';
import { F1Api } from '../f1-api';

@Component({
  selector: 'app-circuits',
  imports: [RouterLink],
  templateUrl: './circuits.html',
  styleUrl: './circuits.css',
})
export class Circuits {
  private api = inject(F1Api);
  private pageMeta = inject(Meta);

  circuits = signal<any[]>([]);
  country = signal('');
  selected = signal<any>(null);
  races = signal<any[]>([]);
  winners = signal<Record<string, string>>({});

  countries = computed(() =>
    [...new Set(this.circuits().map(c => c.country))].sort()
  );

  filtered = computed(() => {
    const land = this.country();
    if (land === '') {
      return this.circuits();
    }
    return this.circuits().filter(c => c.country === land);
  });

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Ontdek Formule 1-circuits, waar ze liggen en welke races er zijn verreden.',
    });
    this.api.getCircuits().subscribe(data => {
      this.circuits.set(data);
    });
  }

  naarPaneel() {
    if (window.innerWidth < 992) {
      setTimeout(() => {
        document.getElementById('paneel')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }

  kies(circuit: any) {
    this.selected.set(circuit);
    this.races.set([]);
    this.winners.set({});
    this.naarPaneel();

    this.api.getCircuitRaces(+circuit.circuitid).subscribe(data => {
      if (this.selected()?.circuitid !== circuit.circuitid) {
        return;
      }

      const races = [...data].sort((a, b) => +b.year - +a.year);
      this.races.set(races);
      this.naarPaneel();

      if (races.length === 0) {
        return;
      }

      forkJoin(races.map(race => this.api.getRaceResults(+race.raceid))).subscribe(all => {
        if (this.selected()?.circuitid !== circuit.circuitid) {
          return;
        }

        const winners: Record<string, string> = {};
        for (const results of all) {
          for (const result of results) {
            if (result.position === '1') {
              winners[result.raceid] = result.forename + ' ' + result.surname;
            }
          }
        }
        this.winners.set(winners);
      });
    });
  }
}