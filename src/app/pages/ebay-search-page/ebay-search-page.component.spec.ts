import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EbaySearchPageComponent } from './ebay-search-page.component';

describe('EbaySearchPageComponent', () => {
  let component: EbaySearchPageComponent;
  let fixture: ComponentFixture<EbaySearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EbaySearchPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EbaySearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
