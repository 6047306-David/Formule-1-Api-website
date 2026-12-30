import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Circuits } from './circuits';

describe('Circuits', () => {
  let component: Circuits;
  let fixture: ComponentFixture<Circuits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Circuits],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Circuits);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
