import { IPaymentRequest } from './IPaymentRequest';
import { IProduct } from './IProduct';

export class StripePaymentRequest implements IPaymentRequest {
  public price: number;
  public cancelUrl: string;
  public lineItems: IProduct[];
}
