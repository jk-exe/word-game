import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyConfigComponent } from './property-config.component';

describe('PropertyConfigComponent', () => {
  let component: PropertyConfigComponent;
  let fixture: ComponentFixture<PropertyConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertyConfigComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertyConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
