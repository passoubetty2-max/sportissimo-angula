import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vitrines } from './vitrines';

describe('Vitrines', () => {
  let component: Vitrines;
  let fixture: ComponentFixture<Vitrines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vitrines],
    }).compileComponents();

    fixture = TestBed.createComponent(Vitrines);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
