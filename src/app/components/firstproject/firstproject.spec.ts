import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Firstproject } from './firstproject';

describe('Firstproject', () => {
  let component: Firstproject;
  let fixture: ComponentFixture<Firstproject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Firstproject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Firstproject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
