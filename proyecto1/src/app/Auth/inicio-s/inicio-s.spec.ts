import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioS } from './inicio-s';

describe('InicioS', () => {
  let component: InicioS;
  let fixture: ComponentFixture<InicioS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InicioS],
    }).compileComponents();

    fixture = TestBed.createComponent(InicioS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
