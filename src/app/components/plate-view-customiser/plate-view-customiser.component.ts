import { Inject } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { PlateViewerConfig } from 'src/app/models/plateViewerConfig';
import { AdminService } from 'src/app/services/admin-service';
import { SmartPlateViewer } from 'src/app/services/smart-plate-viewer-service';
import * as THREE from 'three';
import {
  EventDispatcher,
  Matrix4,
  Plane,
  Raycaster,
  Vector2,
  Vector3,
} from 'three';
import {
  ConfimationDialogComponent,
  ConfimationDialogMessage,
} from '../confimation-dialog/confimation-dialog.component';

@Component({
  selector: 'pla-plate-view-customiser',
  templateUrl: './plate-view-customiser.component.html',
  styleUrls: ['./plate-view-customiser.component.scss'],
})
export class PlateViewCustomiserComponent implements OnInit {
  public width: number;
  public height: number;
  public scaleSize: number;
  public rotX: number;
  public rotY: number;
  public rotZ: number;
  public fontColour: string;
  public imageSource: string;

  public useControls: boolean = false;
  public plateViewer: SmartPlateViewer;
  public config: PlateViewerConfig;
  public originalImage: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PlateViewerConfig,
    public dialogRef: MatDialogRef<PlateViewCustomiserComponent>,
    private adminService: AdminService,
    private dialog: MatDialog
  ) {
    this.plateViewer = new SmartPlateViewer();
    this.config = data;
  }

  ngOnInit(): void {
    console.log('config loading', this.config);
    this.load_existing(this.config);
  }

  public saveImageConfig(): void {
    this.config.config = this.plateViewer.getTextJson();
    this.dialogRef.close(this.config);
  }

  public deleteConfig(): void {
    var conf = this.dialog.open(ConfimationDialogComponent, {
      data: new ConfimationDialogMessage(
        'Deleting this item will remove it forever.'
      ),
    });
    conf.afterClosed().subscribe((status: boolean) => {
      if (!status) return;

      this.adminService.deleteConfig(this.config.id).subscribe(() => {
        this.closeDialog();
      });
    });
  }

  public closeDialog(): void {
    this.dialogRef.close();
  }

  public processFile(imageInput: any) {
    try {
      var imageFile = imageInput.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = () => {
        this.originalImage = reader.result.toString();
      };
    } catch (err: any) {
      console.error(err);
    }
  }

  // PLATE VIEWER TOOLS

  private load_existing(config: PlateViewerConfig): void {
    console.log('load existing');
    this.useControls = true;
    var _config = config.getConfig();
    var params = {
      text: '7 HXS',
      name: _config['name'],
      ..._config['config'],
    };
    this.plateViewer.start(
      params,
      (w, h, x, y, scaleSize, rot_x, rot_y, rot_z, colour) => {
        this.setupControls(w, h, scaleSize, rot_x, rot_y, rot_z, colour);
      }
    );
  }

  public getImage(): void {
    this.plateViewer.getImage((b64: string) => {
      this.imageSource = b64;
    });
  }

  private setupControls(
    width: number,
    height: number,
    scaleSize,
    rot_x: number,
    rot_y: number,
    rot_z: number,
    colour: string
  ): void {
    this.width = width;
    this.height = height;
    this.scaleSize = scaleSize;
    this.rotX = THREE.MathUtils.radToDeg(rot_x);
    this.rotY = THREE.MathUtils.radToDeg(rot_y);
    this.rotZ = THREE.MathUtils.radToDeg(rot_z);
    this.fontColour = colour;
  }

  // add event handlers
  public posChange(): void {
    this.plateViewer.render();
  }

  public fontChange(): void {
    this.plateViewer.setTextSize(this.scaleSize);
    this.plateViewer.setTextColor(this.fontColour);
    this.plateViewer.render();
  }

  public regChange(): void {
    this.plateViewer.changeText(this.plateViewer.text);
  }

  public rotChange(): void {
    this.plateViewer.setTextRotation(this.rotX, this.rotY, this.rotZ);
    this.plateViewer.render();
  }

  public colourPick(_: Event): void {
    this.fontColour = (_.target as any).value;
    this.fontChange();
  }
}
