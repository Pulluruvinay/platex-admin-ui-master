import { Component, Input, OnInit } from '@angular/core';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { SmartPlateViewer } from 'src/app/services/smart-plate-viewer-service';

@Component({
  selector: 'pla-plate-viewer',
  templateUrl: './plate-viewer.component.html',
  styleUrls: ['./plate-viewer.component.css'],
})
export class PlateViewerComponent implements OnInit {
  public imageSource: string = null;
  @Input('registration') public registration: string;

  private savedData = {
    imageInfo: {
      path: './assets/images/ferrari-no-reg.png',
      width: 1109,
      height: 1188,
    },
    textInfo: {
      color: '#000',
      position: {
        x: -240.30000000000004,
        y: -360,
        z: 0,
      },
      scale: {
        x: 0.8,
        y: 0.8,
        z: 0,
      },
      rotation: {
        _x: -0.062275130914441174,
        _y: -0.5621714968450929,
        _z: -0.05640448048132633,
        _order: 'XYZ',
      },
    },
  };

  constructor() {}

  ngOnInit(): void {
    if (
      !this.registration ||
      this.registration == '' ||
      this.registration == null
    )
      return;
    this.StartApp(this.registration);
  }

  private StartApp(registration: string): void {
    // let params = {
    //   text: registration,
    //   fontPath: './assets/UKNumberPlate_Regular.json',
    //   ...this.savedData,
    // };
    // var _ = new SmartPlateViewer();
    // _.start(params, (imageSrc: string) => {
    //   this.imageSource = imageSrc;
    // });
  }
}
