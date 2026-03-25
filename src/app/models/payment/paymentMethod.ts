import { IPaymentService } from 'src/app/services/payment/payment-service';

export class PaymentMethod {
  public id: number;
  public name: string;
  public viewName: string;
  public service: IPaymentService;
}
