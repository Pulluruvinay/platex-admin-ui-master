import { Registration } from './registration';

export class CartItem {
  public registration: Registration;
  public acrylicPlate: boolean;

  constructor(reg: Registration, acrylic: boolean) {
    this.registration = reg;
    this.acrylicPlate = acrylic;
  }
}
