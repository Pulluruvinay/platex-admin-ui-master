import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateViewPageComponent } from './plate-view-page.component';

describe('PlateViewPageComponent', () => {
  let component: PlateViewPageComponent;
  let fixture: ComponentFixture<PlateViewPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateViewPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateViewPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
