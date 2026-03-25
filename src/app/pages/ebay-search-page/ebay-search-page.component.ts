import { Component, OnInit } from '@angular/core';
import { DVLAPlate, DVLATermPlate } from 'src/app/models/dvlaTermPlate';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-ebay-search-page',
  templateUrl: './ebay-search-page.component.html',
  styleUrls: ['./ebay-search-page.component.scss'],
})
export class EbaySearchPageComponent implements OnInit {
  public terms: string;

  public plate_term: string;
  public plate_registration: string;

  public filter: string;
  public termPlates: DVLATermPlate[];
  private alltermPlates: DVLATermPlate[];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.getTermPlates();
  }

  public termHeaders(term: string): string[] {
    return [term, 'registration', 'price', 'percentage'];
  }

  public filterResults(): void {
    if (this.filter == '' || this.filter == null) {
      this.termPlates = this.alltermPlates;
    } else {
      this.termPlates = this.alltermPlates.filter((p) => {
        return p[0].term.toUpperCase().indexOf(this.filter.toUpperCase()) > -1;
      });
    }
  }

  public getTermPlates(): void {
    this.termPlates = [];
    this.adminService.getDVLATermPlates().subscribe((_: DVLATermPlate[]) => {
      this.alltermPlates = _;
      this.filterResults();
    });
  }

  public progressPlate(_DVLAPlate: DVLAPlate): void {
    this.adminService.preListPlate(_DVLAPlate).subscribe(() => {
      console.log('done');
    });
  }

  public deleteTerm(term: string): void {
    this.adminService.deleteDVLATerm(term).subscribe(() => {
      this.alltermPlates = this.alltermPlates.filter((p) => {
        return p[0].term.toUpperCase().indexOf(term.toUpperCase()) == -1;
      });

      this.filterResults();
    });
  }

  public deletePlate(_DVLAPlate: DVLAPlate): void {
    this.adminService
      .deleteDVLAPlate(_DVLAPlate.term, _DVLAPlate.registration)
      .subscribe(() => {
        this.alltermPlates = this.alltermPlates.map((p: any) => {
          p = p.filter((_p: DVLAPlate) => {
            return _p.registration != _DVLAPlate.registration;
          });
          return p;
        });

        this.filterResults();
      });
  }

  public saveTerms(): void {
    this.adminService.addTermsToDVLASearch(this.terms).subscribe(() => {
      this.terms = '';
      this.getTermPlates();
    });
  }

  public savePlate(): void {
    this.adminService
      .addPlateToDVLASearch(this.plate_registration, this.plate_term)
      .subscribe(() => {
        this.plate_registration = '';
        this.plate_term = '';
        this.getTermPlates();
      });
  }
}
