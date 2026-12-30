import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CircuitDetail } from './circuit-detail';

describe('CircuitDetail', () => {
  let component: CircuitDetail;
  let fixture: ComponentFixture<CircuitDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitDetail],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CircuitDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
