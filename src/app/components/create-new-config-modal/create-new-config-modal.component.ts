import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { PlateViewerConfig } from 'src/app/models/plateViewerConfig';
import { PlateViewerData } from 'src/app/models/plateViewerData';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-create-new-config-modal',
  templateUrl: './create-new-config-modal.component.html',
  styleUrls: ['./create-new-config-modal.component.scss'],
})
export class CreateNewConfigModalComponent implements OnInit {
  public config: PlateViewerConfig;
  public imageFile: File;
  public selectedImage: string; // B64
  public groups: PlateViewerConfig[] = [];

  constructor(
    public dialogRef: MatDialogRef<CreateNewConfigModalComponent>,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.config = new PlateViewerConfig();
    this.adminService
      .getImageConfigGroups()
      .subscribe((_: PlateViewerConfig[]) => {
        _ = _.map((c: PlateViewerConfig) => {
          var _ = new PlateViewerConfig(c);
          return _;
        });
        this.groups = _;
      });
  }

  public setGroupId(config: PlateViewerConfig): void {
    this.config.groupId = config.groupId;
  }

  public getConfigThumbnail(config: PlateViewerConfig): string {
    try {
      var url = config.getConfig()['config']['imageInfo']['path'];
      return url;
    } catch (ex: any) {
      console.warn(config, ex);
      return '';
    }
  }

  public closeDialog(): void {
    this.dialogRef.close(this.config);
  }

  public processFile(imageInput: any) {
    try {
      this.imageFile = imageInput.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(this.imageFile);
      reader.onload = () => {
        this.selectedImage = reader.result.toString();
      };
    } catch (err: any) {
      console.error(err);
      this.imageFile = null;
    }
  }

  public submit(): void {
    if (this.imageFile == null) {
      alert('Image cant be empty');
      return;
    }
    if (this.config.groupId == null) {
      alert('Group name cant be empty');
      return;
    }
    if (this.config.carName == null) {
      alert('Car Name cant be empty');
      return;
    }
    this.adminService.uploadPlateImage(this.imageFile).subscribe(
      (res) => {
        console.log(res);
        // now upload the config
        var configData = new PlateViewerData();
        configData.config.imageInfo.path = `https://cdn.platex.co.uk/plate-viewer/${this.imageFile.name}`;
        const _img = new Image();
        const that = this;
        _img.onload = function () {
          configData.config.imageInfo._width = _img.naturalWidth;
          configData.config.imageInfo._height = _img.naturalHeight;
          that.config.config = JSON.stringify(configData);
          that.adminService.saveImageConfig(that.config).subscribe(() => {
            that.closeDialog();
          });
        };

        _img.src = this.selectedImage;
      },
      (err) => {
        console.warn(err);
      }
    );
  }
}
