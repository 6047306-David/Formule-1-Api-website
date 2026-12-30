import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink],
  selector: 'app-team-detail',
  styleUrl: './team-detail.css',
  templateUrl: './team-detail.html',
})
export class TeamDetail {
  private api = inject(F1Api);
  private route = inject(ActivatedRoute);
  private pageMeta = inject(Meta);
  private pageTitle = inject(Title);

  standings = signal<any[]>([]);
  results = signal<any[]>([]);

  seasons = computed(() => {
    const perYear: Record<string, { year: string; drivers: string[]; position: string; points: string }> ={};
    
    for (const result of this.results()) {
      if(!perYear[result.year]) {
        perYear[result.year] = { year: result.year, drivers: [], position: '-', points: '-'};
      }
      const naam = result.forename + ' ' + result.surname;
      if (!perYear[result.year].drivers.includes(naam)) {
        perYear[result.year].drivers.push(naam);
      }
    }
    for (const stand of this.standings()) {
      if (perYear[stand.year]) {
        perYear[stand.year].position = stand.position;
        perYear[stand.year].points = String(+stand.points);
      }
    }
    return Object.values(perYear).sort((a, b) => +b.year - +a.year);
  });

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Bekijk de geschiedenis en Formule 1-resultaten van dit team.',
    });
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getTeamStandings(id).subscribe(data => {
      console.log('stand', data.length);
      this.standings.set(data);
    });
    this.api.getTeamResults(id).subscribe(data => {
      console.log('uitslagen', data.length);
      this.results.set(data);
      if (data[0]?.constructor) {
        this.pageTitle.setTitle(`${data[0].constructor} teamhistorie | F1 Historie`);
        this.pageMeta.updateTag({
          name: 'description',
          content: `Bekijk de Formule 1-teamhistorie van ${data[0].constructor} en ontdek de behaalde race-uitslagen.`,
        });
      }
    });
  }
}
