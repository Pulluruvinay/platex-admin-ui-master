export class PlatexPreListing {
  public id: number;
  public registration: string;
  public imageRegistration: string;
  public price: string;
  public percentage: number;
  public active: boolean;
  public title: string;
  public description: string;
  public tags: string[];
  public added: Date;
  public imageUrls: string[];

  public autoList: boolean = false;
}
