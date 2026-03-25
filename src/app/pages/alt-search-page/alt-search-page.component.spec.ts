import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AltSearchPageComponent } from './alt-search-page.component';

describe('AltSearchPageComponent', () => {
  let component: AltSearchPageComponent;
  let fixture: ComponentFixture<AltSearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AltSearchPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AltSearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
