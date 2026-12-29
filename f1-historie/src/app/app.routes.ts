import { Routes } from '@angular/router';
import { Seasons } from './seasons/seasons';
import { RaceDetail } from './race-detail/race-detail';
import { Standings } from './standings/standings';
import { Drivers } from './drivers/drivers';
import { DriverDetail } from './driver-detail/driver-detail';
import { Circuits } from './circuits/circuits';
import { CircuitDetail } from './circuit-detail/circuit-detail';
import { Teams } from  './teams/teams';
import { TeamDetail } from './team-detail/team-detail';
export const routes: Routes = [
      { path: '', redirectTo: 'seizoenen', pathMatch: 'full'},
    { path: 'seizoenen', component: Seasons, title: 'Seizoenen | F1 Historie'},
    { path: 'race/:id', component: RaceDetail, title: 'Race-uitslag | F1 Historie'},
    { path: 'standen', component: Standings, title: 'Kampioenschapsstand | F1 Historie'},
    { path: 'coureurs', component: Drivers, title: 'Coureurs | F1 Historie'},
    { path: 'coureurs/:id', component: DriverDetail, title: 'Coureur | F1 Historie'},
    { path: 'circuits', component: Circuits, title: 'Circuits | F1 Historie'},
    { path: 'circuits/:id', component: CircuitDetail, title: 'Circuit | F1 Historie'},
    { path: 'teams', component: Teams, title: 'Teams | F1 Historie'},
    { path: 'teams/:id', component: TeamDetail, title: 'Teamhistorie | F1 Historie'},
];
