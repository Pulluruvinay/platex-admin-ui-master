import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from '../http/http-constants';
import { AltSearch } from '../models/altSearch';
import { AuditLog } from '../models/auditLog';
import { DVLAPlate, DVLATermPlate } from '../models/dvlaTermPlate';
import { Order } from '../models/order';
import { PlateViewerConfig } from '../models/plateViewerConfig';
import { PlatexComparisonSite } from '../models/platexComparisonSite';
import { PlatexPreListing } from '../models/platexPreListing';
import { SecureUserDetails } from '../models/secureUserDetails';
import { SplitSearchResp } from '../models/splitSearchResp';
import { WordbankWord } from '../models/wordBankWord';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient) {}

  public verify(): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/authenticate/verify`;
    return this.http.get(url);
  }

  public NotAdmin(): void {
    // should also log an IP
    window.location.href = 'https://www.platex.co.uk';
  }

  //

  public getUsers(): Observable<SecureUserDetails[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-users`;
    return this.http.get<SecureUserDetails[]>(url);
  }

  public getOrders(): Observable<Order[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-orders`;
    return this.http.get<Order[]>(url);
  }

  public getImageConfigGroups(): Observable<PlateViewerConfig[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-plate-viewer-config-groups`;
    return this.http.get<PlateViewerConfig[]>(url);
  }

  public getImageConfigs(): Observable<PlateViewerConfig[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-plate-viewer-configs`;
    return this.http.get<PlateViewerConfig[]>(url);
  }

  public getEbayImageConfigs(): Observable<PlateViewerConfig[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-ebay-image-configs`;
    return this.http.get<PlateViewerConfig[]>(url);
  }

  public deleteConfig(configId: number): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/delete-plate-viewer-config/${configId}`;
    return this.http.delete<any>(url);
  }

  public removeEbayPlate(registration: string): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/remove-pre-ebay-list/${registration}`;
    return this.http.get<any>(url);
  }

  public LISTPLATE(registration: string, token: string): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/create-listing/${registration}`;
    return this.http.get<any>(url, {
      headers: {
        ebayAccessToken: token,
      },
    });
  }

  public saveImageConfig(config: PlateViewerConfig): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/save-plate-viewer-config`;
    return this.http.post<any>(url, config);
  }

  public uploadPlateImage(image: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/upload-plate-viewer-image`;
    return this.http.post<any>(url, formData);
  }

  public uploadEbayImage(registration: string, data: any): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/upload-ebay-image/${registration}`;
    return this.http.post<any>(url, data);
  }

  // ebay auth url
  public getEbayAuth(): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/req-ebay-auth`;
    return this.http.get(url, { responseType: 'text' });
  }

  public getAltSearches(): Observable<AltSearch[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-alt-searches`;
    return this.http.get<AltSearch[]>(url);
  }

  public saveAltSearch(_: AltSearch): Observable<AltSearch[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/save-alt-search/${_.searchTerm}`;
    return this.http.post<AltSearch[]>(
      url,
      _.altSearches.toString().split(',')
    );
  }

  public getAuditLogs(): Observable<AuditLog[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/get-audit-logs`;
    return this.http.get<AuditLog[]>(url);
  }

  public addTermsToDVLASearch(_: string): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/dvla-search-terms`;
    return this.http.post<any[]>(url, _.split(','));
  }

  public addPlateToDVLASearch(
    registration: string,
    term: string
  ): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/add-dvla-plate/${registration}/${term}`;
    return this.http.get<any[]>(url);
  }

  public getDVLATermPlates(): Observable<DVLATermPlate[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/dvla-search-plates`;
    return this.http.get<DVLATermPlate[]>(url);
  }

  public deleteDVLATerm(term: string): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/delete-dvla-term/${term}`;
    return this.http.delete<any>(url);
  }

  public deleteDVLAPlate(term: string, registration: string): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/delete-dvla-plate/${term}/${registration}`;
    return this.http.delete<any>(url);
  }

  public preListPlate(plate: DVLAPlate): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/pre-ebay-list`;
    return this.http.post<any[]>(url, plate);
  }

  public getPreListings(): Observable<PlatexPreListing[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/pre-ebay-listings`;
    return this.http.get<PlatexPreListing[]>(url);
  }

  public updateListing(listing: PlatexPreListing): Observable<any> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/admin/update-pre-list`;
    return this.http.post<any[]>(url, listing);
  }

  //

  public splitSearch(
    term: string,
    plate1: string,
    plate2: string
  ): Observable<SplitSearchResp> {
    var url = `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/side-compare/${term}/${plate1}/${plate2}`;
    return this.http.get<SplitSearchResp>(url);
  }

  public getCompareSites(): Observable<PlatexComparisonSite[]> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/compare/sites`;
    return this.http.get<PlatexComparisonSite[]>(url);
  }

  public addWordBankWord(word: WordbankWord): Observable<void> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/wordbank/add`;
    return this.http.post<void>(url, word);
  }

  public addMultiTermHeader(header: string): Observable<void> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/multi-term/header/add/${header}`;
    return this.http.get<void>(url);
  }

  public addMultiTermsToHeader(
    header: string,
    terms: string[]
  ): Observable<void> {
    var url = `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/multi-term/terms/add/${header}`;
    return this.http.post<void>(url, terms);
  }
}
