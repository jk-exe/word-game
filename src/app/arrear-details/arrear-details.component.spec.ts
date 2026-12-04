import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArrearDetailsComponent } from './arrear-details.component';

describe('ArrearDetailsComponent', () => {
  let component: ArrearDetailsComponent;
  let fixture: ComponentFixture<ArrearDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArrearDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArrearDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
