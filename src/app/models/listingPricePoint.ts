import { ListingType } from './enums/listingType';

export class ListingPricePoint {
  public id: number;
  public listingType: ListingType;
  public price: number;
  public billingPeriod: string;
  public description: string;
}
