import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AppNavigation } from 'src/app/app.component';
import { UserService } from 'src/app/services/user-service';

@Component({
  selector: 'pla-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  @Input('navigation') public navigation: AppNavigation[];

  @Output()
  public navigationToggle: EventEmitter<void> = new EventEmitter<void>();
  @Output()
  public favouriteToggle: EventEmitter<void> = new EventEmitter<void>();

  constructor(public userService: UserService) {}

  ngOnInit(): void {}

  public toggleNavigation(): void {
    this.navigationToggle.emit();
  }

  public showFavourites(): void {
    this.favouriteToggle.emit();
  }
}
