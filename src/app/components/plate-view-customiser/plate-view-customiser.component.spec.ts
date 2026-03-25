import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateViewCustomiserComponent } from './plate-view-customiser.component';

describe('PlateViewCustomiserComponent', () => {
  let component: PlateViewCustomiserComponent;
  let fixture: ComponentFixture<PlateViewCustomiserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateViewCustomiserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateViewCustomiserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
