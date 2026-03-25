import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from '../http/http-constants';
import { PlateDetail } from '../models/plateDetail';
import { PriceBreakdown } from '../models/priceBreakdown';
import { Registration } from '../models/registration';
import { WordbankPlate } from '../models/wordbankPlate';
import { UserService } from './user-service';

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  constructor(private http: HttpClient, private userService: UserService) {}

  public getPlateDetails(regPlate: string): Observable<Registration> {
    return this.http.get<Registration>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/platedetails/payment/${regPlate}`
    );
  }

  public getPlateDetail(regPlate: string): Observable<PlateDetail> {
    return this.http.get<PlateDetail>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/platedetails/${regPlate}`
    );
  }

  public getPlateCount(): Observable<{ totalCount: number }> {
    return this.http.get<{ totalCount: number }>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/stats/count`
    );
  }

  public formatWordbankRegistrations(
    registrations: WordbankPlate[]
  ): WordbankPlate[] {
    registrations.map(
      (r: WordbankPlate) =>
        (r.registration.available = r.registration.price >= 0)
    );
    registrations.map((r: WordbankPlate) =>
      this.createPriceBreakdown(r.registration)
    );
    return registrations;
  }

  public formatRegistrations(registrations: Registration[]): Registration[] {
    registrations.map((r: Registration) => {
      if (r == null) return;
      r.available = r.price >= 0;
    });
    registrations.map((r) => {
      if (
        !this.userService.userFavourites ||
        this.userService.userFavourites.length == 0
      )
        return;
      var _filteredFavourites = this.userService.userFavourites.filter(
        (f) =>
          f.registration.replace(' ', '') == r.registration.replace(' ', '')
      );
      r.favourite = _filteredFavourites && _filteredFavourites.length > 0;
    });
    registrations.map((r) => this.createPriceBreakdown(r));
    registrations.map((r) => {
      if (!r || !r.stars) return;
      var star_parts = r.stars.toString().split('.');
      r.fullStars = Array(parseInt(star_parts[0])).fill('');
      r.halfStar = star_parts.length > 1;
      var empty_star_parts = 5 - r.fullStars.length - (r.halfStar ? 1 : 0);
      if (empty_star_parts != 0)
        r.emptyStars = Array(empty_star_parts).fill('');
      else r.emptyStars = [];
    });
    return registrations.sort((a, b) => (a.score > b.score ? -1 : 1));
  }

  public createPriceBreakdown(reg: Registration): void {
    if (reg == null) return;
    if (reg.plateOwner == 3) return;
    if (reg.price < 0) return;
    const priceBreakdown = new PriceBreakdown();
    priceBreakdown.registrationPrice = parseFloat(
      this.calculateRegistrationPrice(reg).toFixed(2)
    );
    priceBreakdown.vatIncluded = true;
    priceBreakdown.vat =
      priceBreakdown.registrationPrice * 1.2 - priceBreakdown.registrationPrice;
    priceBreakdown.vat = parseFloat(priceBreakdown.vat.toFixed(2));
    priceBreakdown.addedFees = reg.addedFees;

    // Create total
    var total = priceBreakdown.registrationPrice;
    total += priceBreakdown.vat;
    if (priceBreakdown.addedFees) {
      priceBreakdown.addedFees.forEach((fee, _) => {
        total += fee.price / 100;
      });
    } else {
      // Add transfer fee
      if (reg.plateOwner == 0 || !reg.plateOwner) total += 80;
    }

    priceBreakdown.total = parseFloat(total.toFixed(2));
    reg.priceBreakdown = priceBreakdown;
  }

  private calculateRegistrationPrice(reg: Registration): number {
    var inclusiveRegPrice = reg.price / 100;
    var exclusiveRegPrice = inclusiveRegPrice - 80;
    exclusiveRegPrice /= 1.2;
    return exclusiveRegPrice;
  }
}
