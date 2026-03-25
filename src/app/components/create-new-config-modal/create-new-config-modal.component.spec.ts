import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNewConfigModalComponent } from './create-new-config-modal.component';

describe('CreateNewConfigModalComponent', () => {
  let component: CreateNewConfigModalComponent;
  let fixture: ComponentFixture<CreateNewConfigModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateNewConfigModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateNewConfigModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
