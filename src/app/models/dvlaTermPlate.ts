export class DVLAPlate {
  public id: number;
  public term: string;
  public registration: string;
  public price: string;
  public percentage: number;
}

export class DVLATermPlate {
  public plates: DVLAPlate[];
}
