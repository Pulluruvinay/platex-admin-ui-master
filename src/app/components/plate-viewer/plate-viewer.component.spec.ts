import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateViewerComponent } from './plate-viewer.component';

describe('PlateViewerComponent', () => {
  let component: PlateViewerComponent;
  let fixture: ComponentFixture<PlateViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateViewerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
