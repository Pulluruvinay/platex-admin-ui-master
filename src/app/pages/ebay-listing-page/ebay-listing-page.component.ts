import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EbayListingModalComponent } from 'src/app/components/ebay-listing-modal/ebay-listing-modal.component';
import { EbayTokenModalComponent } from 'src/app/components/ebay-token-modal/ebay-token-modal.component';
import { PlatexPreListing } from 'src/app/models/platexPreListing';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-ebay-listing-page',
  templateUrl: './ebay-listing-page.component.html',
  styleUrls: ['./ebay-listing-page.component.scss'],
})
export class EbayListingPageComponent implements OnInit {
  public filter: string;
  private allListings: PlatexPreListing[] = [];
  public listings: PlatexPreListing[] = [];

  public token: string = '';
  public autoList: boolean = false;

  public listingHeaders: string[] = ['registration', 'price', 'title'];

  constructor(private adminService: AdminService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.getPreListings();
  }

  sleep(ms): any {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  public async AUTOLIST(): Promise<void> {
    this.autoList = true;

    await this.AUTOLIST_LISTING(0);
  }

  public eye_status_colour(listing: PlatexPreListing): string {
    var colour = 'black';

    if (listing.imageUrls == null) {
      colour = 'black';
    }
    if (listing.imageUrls != null && !listing.active) {
      colour = 'orange';
    }
    if (listing.imageUrls != null && listing.active) {
      colour = 'green';
    }

    return colour;
  }

  public async AUTOLIST_LISTING(index: number) {
    console.log('.');
    console.log('attempt index', index, this.allListings.length);
    console.log('.');
    if (index >= this.allListings.length) return;
    var listing = this.allListings[index];
    if (listing.active) {
      console.log('SKIPPED', listing.registration, listing.title);
      await this.sleep(500);
      await this.AUTOLIST_LISTING((index += 1));
    } else if (listing.imageUrls != null) {
      console.log('Listing plate', listing.registration);
      this.adminService.LISTPLATE(listing.registration, this.token).subscribe(
        async () => {
          console.log('LISTED', listing.registration, listing.title);
          await this.sleep(500);
          await this.AUTOLIST_LISTING((index += 1));
        },
        async () => {
          console.warn('FAILED', listing.registration);
          await this.sleep(1000);
          await this.AUTOLIST_LISTING((index += 1));
        }
      );
    } else {
      this.viewListing(listing, async () => {
        // AUTO LIST
        console.log('Listing plate', listing.registration);
        this.adminService.LISTPLATE(listing.registration, this.token).subscribe(
          async () => {
            console.log('LISTED', listing.registration, listing.title);
            await this.sleep(500);
            await this.AUTOLIST_LISTING((index += 1));
          },
          async () => {
            console.warn('FAILED', listing.registration);
            await this.sleep(1000);
            await this.AUTOLIST_LISTING((index += 1));
          }
        );
      });
    }
  }

  public createListing(listing: PlatexPreListing): void {
    console.log('Listing plate', listing.registration);
    this.adminService.LISTPLATE(listing.registration, this.token).subscribe(
      () => {
        console.log('LISTED', listing.registration, listing.title);
      },
      () => {
        console.warn('FAILED', listing.registration);
      }
    );
  }

  public filterResults(): void {
    if (this.filter == '' || this.filter == null) {
      this.listings = this.allListings;
    } else {
      this.listings = this.allListings.filter((p) => {
        return p[0].term.toUpperCase().indexOf(this.filter.toUpperCase()) > -1;
      });
    }
  }

  public price(price: string): number {
    return Number.parseInt(price) / 100;
  }

  public reqEbayAuth(): void {
    this.adminService.getEbayAuth().subscribe((_: any) => {
      window.open(_, '_blank');
      var _dialog = this.dialog.open(EbayTokenModalComponent);
    });
  }

  public deleteListing(listing: PlatexPreListing): void {
    this.adminService.removeEbayPlate(listing.registration).subscribe(() => {
      this.listings = this.listings.filter(
        (l) => l.registration != listing.registration
      );
    });
  }

  public async viewListing(
    listing: PlatexPreListing,
    callback: () => Promise<void>
  ): Promise<void> {
    listing.autoList = this.autoList;
    var ori = JSON.stringify(listing);
    var _dialog = this.dialog
      .open(EbayListingModalComponent, {
        data: listing,
        width: '100vw',
        height: '100vh',
        panelClass: 'full-size',
      })
      .afterClosed()
      .subscribe(async (_: PlatexPreListing) => {
        if (this.autoList) {
          if (callback) await callback();
        } else {
          // NOT USED FOR AUTO LIST
          if (_ == null) return;
          listing = _;
          var new_list = JSON.stringify(_);
          if (ori == new_list) return;
          // save listing
          this.adminService.updateListing(listing).subscribe(() => {
            this.getPreListings();
          });
        }
      });
  }

  public getPreListings(): void {
    this.adminService.getPreListings().subscribe((_: PlatexPreListing[]) => {
      this.allListings = _;
      this.filterResults();
    });
  }
}
