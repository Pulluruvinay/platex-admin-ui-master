import { Component, OnInit } from '@angular/core';
import { AltSearch } from 'src/app/models/altSearch';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-alt-search-page',
  templateUrl: './alt-search-page.component.html',
  styleUrls: ['./alt-search-page.component.scss'],
})
export class AltSearchPageComponent implements OnInit {
  public newAltSearch: AltSearch = new AltSearch();
  public altSearches: AltSearch[] = [];
  public altSearchHeaders: string[] = ['searchTerm', 'altSearches'];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getAltSearches().subscribe((_: AltSearch[]) => {
      this.altSearches = _;
    });
  }

  public editRow(event: Event, _: AltSearch, state: boolean) {
    event.stopPropagation();
    _['editing'] = state;
  }

  public saveRow(_: AltSearch) {
    this.adminService.saveAltSearch(_).subscribe(
      () => {
        _['editing'] = false;
        alert('complete');
      },
      () => {
        _['editing'] = false;
        alert('something went wrong, check logs page.');
      }
    );
  }
}
