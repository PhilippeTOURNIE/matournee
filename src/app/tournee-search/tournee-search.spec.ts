import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourneeSearch } from './tournee-search';

describe('TourneeSearch', () => {
  let component: TourneeSearch;
  let fixture: ComponentFixture<TourneeSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourneeSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourneeSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
