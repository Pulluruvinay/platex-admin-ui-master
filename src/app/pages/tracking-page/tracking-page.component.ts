import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import {
  RegistrationTrack,
  RegistrationTrackPoint,
  TrackingService,
} from 'src/app/services/tracking-service';

@Component({
  selector: 'pla-tracking-page',
  templateUrl: './tracking-page.component.html',
  styleUrls: ['./tracking-page.component.scss'],
})
export class TrackingPageComponent implements OnInit {
  public daysHistory: number = 1;

  @ViewChild(MatSort) sort: MatSort;
  public trackedPlateHeaders: string[] = [
    'registration',
    'trackCount',
    'comparedCount',
    'clickCount',
    'affiliateCount',
    // 'actions',
  ];
  public allTrackedPlates: MatTableDataSource<RegistrationTrack> =
    new MatTableDataSource<RegistrationTrack>([]);

  public registrationTrackingHeaders: string[] = [
    'day',
    'registration',
    // 'impressionCount',
    // 'comparedCount',
    // 'clickCount',
    // 'affiliateCount',
    'affiliateLinkClicks',
  ];
  public registrationTracking: RegistrationTrackPoint[] = [];

  constructor(private trackingService: TrackingService) {}

  ngOnInit(): void {
    this.allTrackedPlates.sort = this.sort;
    this.loadAllTrackedRegistrations(this.daysHistory);
  }

  public setDays(days: number): void {
    this.daysHistory = days;
    this.loadAllTrackedRegistrations(days);
  }

  public loadAllTrackedRegistrations(days: number): void {
    this.allTrackedPlates.data = [];
    this.trackingService.getTrackedRegistrations(days).subscribe((_) => {
      this.allTrackedPlates = new MatTableDataSource(_);
      this.allTrackedPlates.sort = this.sort;
    });
  }

  public loadRegistrationTrackPoints(registration: string): void {
    this.registrationTracking = [];
    this.trackingService.getTrackedRegistration(registration).subscribe((_) => {
      this.registrationTracking = _.map((x) => {
        x.affiliateLinkClicks = x.affiliateLinkClicks.map((l) => {
          var templ = l
            .replace('https://', '')
            .replace('http://', '')
            .replace('www.', '');
          templ = templ.substring(0, templ.indexOf('.'));
          if (templ == '') templ = l;
          return templ;
        });
        return x;
      });
    });
  }
}
