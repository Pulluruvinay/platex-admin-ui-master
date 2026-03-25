import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbayListingPageComponent } from './ebay-listing-page.component';

describe('EbayListingPageComponent', () => {
  let component: EbayListingPageComponent;
  let fixture: ComponentFixture<EbayListingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EbayListingPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EbayListingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
