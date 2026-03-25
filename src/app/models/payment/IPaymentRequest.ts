import { IProduct } from './IProduct';

export interface IPaymentRequest {
  cancelUrl: string;
  price: number;
  lineItems: IProduct[];
}
