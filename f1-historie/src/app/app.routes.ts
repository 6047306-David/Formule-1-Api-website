import { Routes } from '@angular/router';
import { Seasons } from './seasons/seasons';
import { RaceDetail } from './race-detail/race-detail';
import { Standings } from './standings/standings';
import { Drivers } from './drivers/drivers';
import { Circuits } from './circuits/circuits';
import { Teams } from  './teams/teams';
export const routes: Routes = [
    { path: '', redirectTo: 'seizoenen', pathMatch: 'full'},
    { path: 'seizoenen', component: Seasons},
    { path: 'race/:id', component: RaceDetail},
    { path: 'standen', component: Standings},
    { path: 'coureurs', component: Drivers},
    { path: 'coureurs/:id', component: Drivers},
    { path: 'circuits', component: Circuits},
    { path: 'teams', component: Teams},
];
