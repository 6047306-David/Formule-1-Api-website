import { Component, inject, signal } from '@angular/core';
import { DecimalPipe, Location } from '@angular/common';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { F1Api } from '../f1-api';


@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-race-detail',
  styleUrl: './race-detail.css',
  templateUrl: './race-detail.html',
})
export class RaceDetail {
  private api = inject(F1Api);
  private route = inject(ActivatedRoute);
  private location = inject(Location);

  results = signal<any[]>([]);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    this.api.getRaceResults(Number(id)).subscribe(data => {
      console.log('uitslag', data);
      this.results.set(data);
    });
  }
   terug(){
      this.location.back();
    }
}
