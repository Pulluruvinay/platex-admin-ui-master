import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from '../http/http-constants';

export class RegistrationTrack {
  constructor(
    public registration: string,
    public trackCount: number,
    public impressionCount: number,
    public comparedCount: number,
    public clickCount: number,
    public affiliateCount: number
  ) {}
}

export class RegistrationTrackPoint {
  constructor(
    public registration: string,
    public impressionCount: number,
    public comparedCount: number,
    public clickCount: number,
    public affiliateCount: number,
    public affiliateLinkClicks: string[],
    public day: Date
  ) {}
}

@Injectable({ providedIn: 'root' })
export class TrackingService {
  constructor(private http: HttpClient) {}

  public getTrackedRegistrations(
    days: number
  ): Observable<RegistrationTrack[]> {
    return this.http.get<RegistrationTrack[]>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/tracking/registrations?days=${days}`
    );
  }

  public getTrackedRegistration(
    registration: string
  ): Observable<RegistrationTrackPoint[]> {
    return this.http.get<RegistrationTrackPoint[]>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/tracking/${registration}/tracking`
    );
  }
}
