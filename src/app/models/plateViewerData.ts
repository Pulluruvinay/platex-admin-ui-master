class Vector3Ordered {
  public _x: number = 0;
  public _y: number = 0;
  public _z: number = 0;
  public _order: string = 'XYZ';
}

class Vector3 {
  public x: number = 0;
  public y: number = 0;
  public z: number = 0;

  constructor(_x, _y, _z) {
    this.x = _x;
    this.y = _y;
    this.z = _z;
  }
}

export class ImageInfo {
  public path: string;
  public _height: number;
  public _width: number;
}

export class TextInfo {
  public color: string = '#000';
  public position: Vector3 = new Vector3(0, 0, 0);
  public scale: Vector3 = new Vector3(1, 1, 1);
  public rotation: Vector3Ordered = new Vector3Ordered();
}

export class PlateViewerConfigData {
  public imageInfo: ImageInfo = new ImageInfo();
  public textInfo: TextInfo = new TextInfo();
}

export class PlateViewerData {
  public config: PlateViewerConfigData = new PlateViewerConfigData();
  public name: string = 'NEW-CONFIG';
}
