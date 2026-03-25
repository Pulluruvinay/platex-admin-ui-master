import { OrderStatus } from './enums/oderStatus';
import { PlateOwner } from './enums/plateOwner';

export class PlatexOrder {
  public id: number;
  public uniqueId: string;
  public registration: string;
  public price: number;
  public acrylicPlate: boolean;
  public orderStatus: OrderStatus;
  public transactionId: string;
  public userId: string;
  public plateOwner: PlateOwner;
  public paymentMethod: string;
  public orderDate: Date;
  public understandVehicleAge: boolean;
}
