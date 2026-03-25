import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbayTokenModalComponent } from './ebay-token-modal.component';

describe('EbayTokenModalComponent', () => {
  let component: EbayTokenModalComponent;
  let fixture: ComponentFixture<EbayTokenModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EbayTokenModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EbayTokenModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
