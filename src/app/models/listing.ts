import { ListingType } from './enums/listingType';

export class Listing {
  public id: number;
  public registration: string;
  public style: string;
  public searchTerm: string;
  public price: number;
  public listingType: ListingType;
}
