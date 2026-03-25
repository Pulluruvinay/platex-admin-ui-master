export class BYOTermBreakdown {
  public style: string;
  public prefix: string;
  public numbers: string;
  public letters: string;
}

export class BYOTermResponse {
  public current: BYOTermBreakdown;
  public prefix: BYOTermBreakdown;
  public suffix: BYOTermBreakdown;
}
