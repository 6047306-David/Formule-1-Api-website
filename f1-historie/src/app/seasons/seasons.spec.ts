import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Seasons } from './seasons';

describe('Seasons', () => {
  let component: Seasons;
  let fixture: ComponentFixture<Seasons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seasons],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Seasons);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
