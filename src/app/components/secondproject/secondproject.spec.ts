import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Secondproject } from './secondproject';

describe('Secondproject', () => {
  let component: Secondproject;
  let fixture: ComponentFixture<Secondproject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Secondproject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Secondproject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
