import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RaceDetail } from './race-detail';

describe('RaceDetail', () => {
  let component: RaceDetail;
  let fixture: ComponentFixture<RaceDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaceDetail],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RaceDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
