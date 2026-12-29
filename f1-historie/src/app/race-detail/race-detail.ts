import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe, Location } from '@angular/common';
import { ActivatedRoute, RouterLink} from '@angular/router';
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
    const id = this.route.snapshot.paramMap.get('id');

    this.api.getRace(Number(id)).subscribe(data => {
      this.race.set(data[0]);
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
