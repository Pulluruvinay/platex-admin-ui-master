import { PriceBreakdown } from './priceBreakdown';
import { ThirdPartySeller } from './thirdPartySeller';

export class AddedFee {
  public name: string;
  public viewName: string;
  public description: string;
  public price: number;
}

export class Registration {
  public id: number;
  public index: number;
  public search: string;
  public registration: string;
  public formattedRegistration: string;
  public alphabet: string;
  public prefix: string;
  public term: string;
  public suffix: string;
  public score: number;
  public percentage: number;
  public startingFrom: number;
  public stars: number;
  public fullStars: string[];
  public halfStar: boolean;
  public emptyStars: string[];
  public style: string;
  public price: number;
  public plateOwner: number;
  public finance: boolean;
  public financeDetails: any;
  public addedFees: AddedFee[];
  public priceBreakdown: PriceBreakdown;
  public sellers: ThirdPartySeller;
  public available: boolean;
  public favourite: boolean = false;
  public registered: string = null;

  // Only needed to new up a plate?
  constructor(
    public _id: number,
    public _registration: string,
    public _formattedRegistration: string,
    public _price: number = 0
  ) {
    this.id = _id;
    this.registration = _registration;
    this.formattedRegistration = _formattedRegistration;
    this.price = _price;
  }
}
