import { ComponentFixture, TestBed } from '@angular/core/testing';
import { tableau_de_bord } from './tableau_de_bord';

describe('Dashboard', () => {
  let component: tableau_de_bord;
  let fixture: ComponentFixture<tableau_de_bord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [tableau_de_bord],
    }).compileComponents();

    fixture = TestBed.createComponent(tableau_de_bord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
