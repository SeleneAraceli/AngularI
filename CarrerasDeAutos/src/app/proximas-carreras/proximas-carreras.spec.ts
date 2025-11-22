import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProximasCarreras } from './proximas-carreras';

describe('ProximasCarreras', () => {
  let component: ProximasCarreras;
  let fixture: ComponentFixture<ProximasCarreras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProximasCarreras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProximasCarreras);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
