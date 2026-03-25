import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatDialogConfig, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { PlatformModule } from '@angular/cdk/platform';
import { MatRippleModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PlateComponent } from './components/plate/plate.component';
import { HeaderComponent } from './components/header/header.component';
import { NoCacheHeadersInterceptor } from './http/no-cache-header';
import { UrlInterceptor } from './http/url-interceptor';
import { TokenInterceptor } from './http/token-interceptor';
import { SessionService } from './services/session-service';
import { UserService } from './services/user-service';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { PlateViewerComponent } from './components/plate-viewer/plate-viewer.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { PlateViewPageComponent } from './pages/plate-view-page/plate-view-page.component';
import { ListsPageComponent } from './pages/lists-page/lists-page.component';
import { ResultsHeaderComponent } from './components/results-header/results-header.component';
import { ColorPickerModule } from 'ngx-color-picker';
import { PlateViewCustomiserComponent } from './components/plate-view-customiser/plate-view-customiser.component';
import { CreateNewConfigModalComponent } from './components/create-new-config-modal/create-new-config-modal.component';
import { LogsPageComponent } from './pages/logs-page/logs-page.component';
import { AltSearchPageComponent } from './pages/alt-search-page/alt-search-page.component';
import { ConfimationDialogComponent } from './components/confimation-dialog/confimation-dialog.component';
import { EbaySearchPageComponent } from './pages/ebay-search-page/ebay-search-page.component';
import { EbayListingPageComponent } from './pages/ebay-listing-page/ebay-listing-page.component';
import { EbayListingModalComponent } from './components/ebay-listing-modal/ebay-listing-modal.component';
import { EbayTokenModalComponent } from './components/ebay-token-modal/ebay-token-modal.component';
import { TrackingPageComponent } from './pages/tracking-page/tracking-page.component';
import { MatSortModule } from '@angular/material/sort';

@NgModule({
  declarations: [
    AppComponent,
    PlateComponent,
    TopBarComponent,
    PlateViewerComponent,
    HeaderComponent,
    LoginPageComponent,
    LandingPageComponent,
    PlateViewPageComponent,
    ListsPageComponent,
    ResultsHeaderComponent,
    PlateViewCustomiserComponent,
    CreateNewConfigModalComponent,
    LogsPageComponent,
    AltSearchPageComponent,
    ConfimationDialogComponent,
    EbaySearchPageComponent,
    EbayListingPageComponent,
    EbayListingModalComponent,
    EbayTokenModalComponent,
    TrackingPageComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatIconModule,
    MatSelectModule,
    MatSidenavModule,
    MatProgressSpinnerModule,
    MatSliderModule,
    MatCheckboxModule,
    MatDialogModule,
    MatCardModule,
    MatTooltipModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatTableModule,
    MatSortModule,
    MatBadgeModule,
    MatExpansionModule,
    MatDividerModule,
    MatTabsModule,
    MatProgressBarModule,
    MatSlideToggleModule,
    PlatformModule,
    MatRippleModule,
    ColorPickerModule,
  ],
  providers: [
    SessionService,
    UserService,
    MatDialogConfig,
    CurrencyPipe,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UrlInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: NoCacheHeadersInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
