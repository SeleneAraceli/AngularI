import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Autodromos } from './autodromos';

describe('Autodromos', () => {
  let component: Autodromos;
  let fixture: ComponentFixture<Autodromos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Autodromos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Autodromos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
