export class PlateViewerConfig {
  public id: number;
  public carName: string;
  public config: string;
  public imageName: string;
  public groupId: string;
  public ebay_only: boolean;

  constructor(_?: PlateViewerConfig) {
    if (_ == null) return;
    this.id = _.id;
    this.carName = _.carName;
    this.config = _.config;
    this.imageName = _.imageName;
    this.groupId = _.groupId;
    this.ebay_only = _.ebay_only;
  }

  public getConfig(): any {
    return JSON.parse(this.config);
  }
}
