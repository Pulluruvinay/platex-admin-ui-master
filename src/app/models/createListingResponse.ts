import { Listing } from './listing';

export class CreateListingResponse {
  public listing: Listing;
  public success: boolean;
  public errorMessage: string;
}
