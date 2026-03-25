import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbayListingModalComponent } from './ebay-listing-modal.component';

describe('EbayListingModalComponent', () => {
  let component: EbayListingModalComponent;
  let fixture: ComponentFixture<EbayListingModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EbayListingModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EbayListingModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
