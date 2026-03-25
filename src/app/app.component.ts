import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import {
  NavigationEnd,
  NavigationStart,
  Router,
  RouterEvent,
} from '@angular/router';
import { AdminService } from './services/admin-service';
import { SessionService } from './services/session-service';

export class AppNavigationMenu {
  constructor(
    public action: () => void = () => {},
    public viewRoute: string,
    public icon: boolean,
    public active: () => boolean = () => {
      return true;
    },
    public subMenu?: AppNavigationMenu[]
  ) {}
}

export class AppNavigation {
  constructor(
    public route: string,
    public viewRoute: string,
    public icon: boolean,
    public active: () => boolean = () => {
      return true;
    },
    public menu?: AppNavigationMenu[]
  ) {}
}

@Component({
  selector: 'pla-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild('navDrawer', { static: true }) public navDrawer: MatSidenav;
  public navigation: AppNavigation[] = this.getNavigation();

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private adminService: AdminService
  ) {
    this.router.events.subscribe((e: RouterEvent) => {
      if (e instanceof NavigationStart) {
        this.navDrawer.close();
        this.ScrollToTop();
        if (
          !this.sessionService.isLoggedIn() &&
          e.url != '/login' &&
          e.url != '/register'
        ) {
          this.router.navigate(['/login']);
        } else {
          if (
            this.sessionService.isLoggedIn() &&
            !this.sessionService.isAdmin()
          ) {
            this.sessionService.signOut(() => {
              this.adminService.NotAdmin();
            });
          }
        }
      } else if (e instanceof NavigationEnd) {
        this.refreshNavigation();
      }
    });

    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  private ScrollToTop(): void {
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
    }, 10);
  }

  private refreshNavigation(): void {
    this.navigation = this.getNavigation();
  }

  private getNavigation(): AppNavigation[] {
    if (!this.sessionService.isAdmin()) return [];
    var allNavigation = [
      new AppNavigation('/lists', 'LISTS', false, () => true, []),
      new AppNavigation('/plate-viewer', 'PLATE VIEWER', false),
      new AppNavigation('/alt-searches', 'ALT SEARCHES', false),
      new AppNavigation('/logs', 'LOGS', false),
      new AppNavigation('/tracking', 'TRACKING', false),
      // new AppNavigation('/ebay-search', 'eBay', false, () => true, [
      //   new AppNavigationMenu(
      //     () => this.router.navigate(['/ebay-search']),
      //     'eBay Search',
      //     false
      //   ),
      //   new AppNavigationMenu(
      //     () => this.router.navigate(['/ebay-listings']),
      //     'eBay Listings',
      //     false
      //   ),
      // ]),
      new AppNavigation(
        '/landing',
        'person',
        true,
        () => this.sessionService.isLoggedIn(),
        this.accountNavMenu()
      ),
    ];
    return allNavigation.filter((n) => n.active());
  }

  private accountNavMenu(): AppNavigationMenu[] {
    var menu = [
      new AppNavigationMenu(
        () => {
          this.signOut();
        },
        'Sign out',
        false
      ),
    ];
    return menu;
  }

  private adminNavigation(): AppNavigationMenu {
    if (!this.sessionService.isLoggedIn()) return;
    if (!this.sessionService.isAdmin()) return;
    return new AppNavigationMenu(
      () => {
        this.router.navigate(['/admin']);
      },
      'Admin',
      false
    );
  }

  private signOut(): void {
    this.sessionService.signOut(() => {
      this.router.navigate(['/login']);
    });
  }

  private viewAccount(): void {
    this.router.navigate(['/account']);
  }
}
