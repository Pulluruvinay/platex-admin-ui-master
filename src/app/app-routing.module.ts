import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AltSearchPageComponent } from './pages/alt-search-page/alt-search-page.component';
import { EbayListingPageComponent } from './pages/ebay-listing-page/ebay-listing-page.component';
import { EbaySearchPageComponent } from './pages/ebay-search-page/ebay-search-page.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { ListsPageComponent } from './pages/lists-page/lists-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { LogsPageComponent } from './pages/logs-page/logs-page.component';
import { PlateViewPageComponent } from './pages/plate-view-page/plate-view-page.component';
import { TrackingPageComponent } from './pages/tracking-page/tracking-page.component';

const routes: Routes = [
  { path: '', redirectTo: '/landing', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent },
  { path: 'landing', component: LandingPageComponent },

  { path: 'lists', component: ListsPageComponent },
  { path: 'plate-viewer', component: PlateViewPageComponent },
  { path: 'alt-searches', component: AltSearchPageComponent },
  { path: 'logs', component: LogsPageComponent },
  { path: 'ebay-search', component: EbaySearchPageComponent },
  { path: 'ebay-listings', component: EbayListingPageComponent },
  { path: 'tracking', component: TrackingPageComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
