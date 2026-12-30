import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { forkJoin } from 'rxjs';
import { F1Api } from  '../f1-api';


@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-circuit-detail',
  styleUrl: './circuit-detail.css',
  templateUrl: './circuit-detail.html',
})
export class CircuitDetail {
  private api = inject(F1Api);
  private route = inject(ActivatedRoute);
  private pageMeta = inject(Meta);
  private pageTitle = inject(Title);

  circuit = signal<any>(null);
  races = signal<any[]>([]);
  winners = signal<Record<string, string>>({});

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Ontdek de geschiedenis en Formule 1-races van dit circuit.',
    });
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getCircuit(id).subscribe(data => {
      this.circuit.set(data[0]);
      if (data[0]?.name) {
        this.pageTitle.setTitle(`${data[0].name} circuit | F1 Historie`);
        this.pageMeta.updateTag({
          name: 'description',
          content: `Ontdek ${data[0].name} in ${data[0].location}, ${data[0].country}, en bekijk de Formule 1-races op dit circuit.`,
        });
      }
    });

    this.api.getCircuitRaces(id).subscribe(data => {
      const races = [...data].sort((a, b) => +b.year - +a.year);
      this.races.set(races);

      if (races.length === 0) {
        return;
      }

      forkJoin(races.map(race => this.api.getRaceResults(+race.raceid))).subscribe(all => {
        const winners: Record<string, string> = {};
        for(const results of all) {
          for(const result of results) {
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
