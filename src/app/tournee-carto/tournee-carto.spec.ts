import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourneeCarto } from './tournee-carto';

describe('TourneeCarto', () => {
  let component: TourneeCarto;
  let fixture: ComponentFixture<TourneeCarto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourneeCarto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourneeCarto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
