import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Standings } from './standings';

describe('Standings', () => {
  let component: Standings;
  let fixture: ComponentFixture<Standings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Standings],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Standings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
