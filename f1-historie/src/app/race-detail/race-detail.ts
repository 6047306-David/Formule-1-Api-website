import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe, Location } from '@angular/common';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { F1Api } from '../f1-api';


@Component({
  imports: [DatePipe, DecimalPipe, RouterLink],
  selector: 'app-race-detail',
  styleUrl: './race-detail.css',
  templateUrl: './race-detail.html',
})
export class RaceDetail {
  private api = inject(F1Api);
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private pageMeta = inject(Meta);
  private pageTitle = inject(Title);

  results = signal<any[]>([]);
  race = signal<any>(null);

  podium = computed(() => {
    const r = this.results();
    if (r.length < 3) {
      return [];
    }
    return [r[1], r[0], r[2]];
  });

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Bekijk de uitslag van deze Formule 1-race en de prestaties van de coureurs.',
    });
    const id = this.route.snapshot.paramMap.get('id');

    this.api.getRace(Number(id)).subscribe(data => {
      this.race.set(data[0]);
      if (data[0]) {
        this.pageTitle.setTitle(`${data[0].name} ${data[0].year} uitslag | F1 Historie`);
        this.pageMeta.updateTag({
          name: 'description',
          content: `Bekijk de uitslag van de ${data[0].name} ${data[0].year}, met de resultaten van de coureurs.`,
        });
      }
    })

    this.api.getRaceResults(Number(id)).subscribe(data => {
      console.log('uitslag', data);
      this.results.set(data);
    });
  }
   terug(){
      this.location.back();
    }
}
