import { OrderType } from '../services/payment/order-type.enum';
import { OrderStatus } from './enums/oderStatus';

export class Order {
  public id: number;
  public price: number;
  public userId: string;
  public transactionId: string;
  public paymentMethod: string;
  public orderStatus: OrderStatus;
  public orderDate: Date;
  public uniqueId: string;
  public orderType: OrderType;
}
