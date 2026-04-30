import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriqueAbonnement } from './historique-abonnement';

describe('HistoriqueAbonnement', () => {
  let component: HistoriqueAbonnement;
  let fixture: ComponentFixture<HistoriqueAbonnement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriqueAbonnement],
    }).compileComponents();

    fixture = TestBed.createComponent(HistoriqueAbonnement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
