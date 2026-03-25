import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PlateViewerConfig } from 'src/app/models/plateViewerConfig';
import { PlatexPreListing } from 'src/app/models/platexPreListing';
import { AdminService } from 'src/app/services/admin-service';
import { SmartPlateViewer } from 'src/app/services/smart-plate-viewer-service';
import * as THREE from 'three';

@Component({
  selector: 'pla-ebay-listing-modal',
  templateUrl: './ebay-listing-modal.component.html',
  styleUrls: ['./ebay-listing-modal.component.scss'],
})
export class EbayListingModalComponent implements OnInit {
  public listing: PlatexPreListing;
  public generatedImages: string[] = [];
  private generatedFiles: {}[] = [];
  private configs: PlateViewerConfig[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PlatexPreListing,
    public dialogRef: MatDialogRef<EbayListingModalComponent>,
    private adminService: AdminService
  ) {
    this.listing = JSON.parse(JSON.stringify(data));
  }

  ngOnInit(): void {
    if (this.listing.imageUrls == null || this.listing.imageUrls.length == 0) {
      // no listings
      this.pickImagesForListing();
    } else {
      this.generatedImages = this.listing.imageUrls;
      if (this.listing.autoList) this.dialogRef.close();
    }
  }

  private pickImagesForListing(): void {
    // Get a select 5 images from config list where ebay = true
    this.adminService
      .getEbayImageConfigs()
      .subscribe((_configs: PlateViewerConfig[]) => {
        // take x random configs

        _configs = _configs.filter((c) => c.ebay_only);

        var plateImageTrue = Math.floor(Math.random() * (10 - 1 - 0) + 0);
        var platoConfig = _configs.find((p) => p.carName == 'plato');
        _configs = _configs.filter((p) => p.carName != 'plato');
        var _frontConfigs = _configs.filter((p) =>
          p.carName.endsWith('_FRONT')
        );
        if (plateImageTrue > 5) {
          this.configs.push(new PlateViewerConfig(platoConfig));
        } else {
          var x = Math.floor(
            Math.random() * (_frontConfigs.length - 1 - 0) + 0
          );
          var c = _frontConfigs.splice(x, 1)[0];
          _configs = _configs.filter((p) => p.carName != c.carName); // Remove selected title image
          this.configs.push(new PlateViewerConfig(c));
        }

        var numberOfConfigsRequired = 6;
        var count = _configs.length;
        if (count < numberOfConfigsRequired) {
          _configs.forEach((c) => {
            this.configs.push(new PlateViewerConfig(c));
          });
        } else {
          while (this.configs.length < numberOfConfigsRequired) {
            var x = Math.floor(Math.random() * (_configs.length - 1 - 0) + 0);
            var c = _configs.splice(x, 1)[0];
            this.configs.push(new PlateViewerConfig(c));
          }
        }

        // this.configs.forEach((config: PlateViewerConfig, index: number) => {
        //   let params = {
        //     text: this.listing.imageRegistration,
        //     ...config.getConfig()['config'],
        //   };
        //   var _ = new SmartPlateViewer();
        //   _.start(params, (src: string) => {
        //     this.generatedImages.push(src);
        //     var fileName =
        //       config.carName.split(' ').join('_') +
        //       '_' +
        //       this.listing.registration;

        //     this.generatedFiles.push({
        //       id: index,
        //       name: fileName,
        //       b64: src,
        //     });

        //     this.prepareUpload();
        //     _.dispose();
        //   });
        // });
      });
  }

  public prepareUpload(): void {
    this.generatedFiles.sort(
      (a: { id: number }, b: { id: number }) => a.id - b.id
    );
    if (this.generatedFiles.length != this.configs.length) return;
    if (this.listing.imageUrls != null) return;
    console.log('upload images', this.listing.registration);
    this.adminService
      .uploadEbayImage(this.listing.registration, this.generatedFiles)
      .subscribe(
        () => {
          console.log('images added', this.listing.registration);
          if (!this.listing.autoList) return;
          this.dialogRef.close();
        },
        () => {
          console.warn('failed to add images', this.listing.registration);
          if (!this.listing.autoList) return;
          this.dialogRef.close();
        }
      );
  }

  // no save
  public closeDialog(): void {
    this.dialogRef.close(this.data);
  }

  // save
  public save(): void {
    this.dialogRef.close(this.listing);
  }
}
