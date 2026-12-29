import { Injectable, inject } from  '@angular/core';
import { HttpClient } from '@angular/common/http';
import { race } from 'rxjs/operators';


@Injectable({ providedIn: 'root'})
export class F1Api {
  private http = inject(HttpClient);
  private baseUrl = 'https://webteacher.nl/formule1/json.php';

  getSeasons() {
    return this.http.get<any[]>(this.baseUrl, { params:  { data: 'seasons' }});
  }
  getRaces(year: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'races', year }});
  }
  getResults(year: number){
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'results', year }});
  }
  getRaceResults(raceId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'results', raceid: raceId}});
  }
  getRace(raceId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'races', raceid: raceId} });
  }
  getDriverStandings(year: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'driverstandings', year} });
  }
  getConstructorStandings(year: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'constructorstandings', year} });
  }
  getDrivers() {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'drivers'} });
  }
  getDriver(driverId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'drivers', driverid: driverId} });
  }
  getDriverResults(driverId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'results', driverid: driverId} });
  }
  getCircuits() {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'circuits' } });
  }
  getCircuit(circuitId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'circuits', circuitid: circuitId } });
  }
  getCircuitRaces(circuitId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'races', circuitid: circuitId} });
  }
  getConstructors(){
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'constructors' }} );  
  }
  getConstructor(){
    return this.getConstructors();
  }
  getTeamStandings(constructorId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'constructorstandings', constructorid: constructorId } });
  }
  getTeamResults(constructorId: number) {
    return this.http.get<any[]>(this.baseUrl, { params: { data: 'results', constructorid: constructorId } });
  }
}