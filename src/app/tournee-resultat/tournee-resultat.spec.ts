import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourneeResultat } from './tournee-resultat';

describe('TourneeResultat', () => {
  let component: TourneeResultat;
  let fixture: ComponentFixture<TourneeResultat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourneeResultat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourneeResultat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
