import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Registration } from '../models/registration';
import { Observable, of } from 'rxjs';
import { SynonymResult } from '../models/synonymResult';
import { HTTPCONSTANTS } from '../http/http-constants';
import { InitialSearchResults } from '../models/initialsSearchResults';
import { WordbankPlate } from '../models/wordbankPlate';
import { MultiTermOption } from '../models/multiTermOption';
import { MultiTermPlate } from '../models/multiTermPlate';
import { NamePlateResponse } from '../models/namePlateResponse';
import { Country } from '../models/country';
import { BYOTermResponse } from '../models/byoTermResponse';

@Injectable({ providedIn: 'root' })
export class SearchService {
  // Raw search
  private lastResults: Registration[];
  private lastSearch: string;

  // Synonym search
  private lastSynonymResults: SynonymResult[];
  private lastSynonymSearch: string;

  constructor(private httpClient: HttpClient) {}

  public searchRaw(
    search: string,
    callback: (results: Registration[]) => void
  ): void {
    if (search == this.lastSearch) {
      callback(this.lastResults);
      return;
    }
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search/${search}`
      )
      .subscribe(
        (res: Registration[]) => {
          this.lastSearch = search;
          this.lastResults = res;
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchInitials(
    initials: string,
    callback: (results: InitialSearchResults) => void
  ): void {
    this.httpClient
      .get<InitialSearchResults>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search-initials/${initials}`
      )
      .subscribe(
        (res: InitialSearchResults) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchPerfect(
    term: string,
    callback: (results: Registration[]) => void
  ): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search-perfect/${term}`
      )
      .subscribe(
        (res: Registration[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchDatelessLength(
    length: number,
    callback: (results: Registration[]) => void
  ): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search-dateless/${length}`
      )
      .subscribe(
        (res: Registration[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchWordbank(
    firstLetter: string,
    callback: (results: WordbankPlate[]) => void
  ): void {
    this.httpClient
      .get<WordbankPlate[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/wordbank/words/${firstLetter}`
      )
      .subscribe(
        (res: WordbankPlate[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public fetchMultiTermOptions(
    tag: string,
    callback: (results: MultiTermOption[]) => void
  ): void {
    this.httpClient
      .get<MultiTermOption[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/multi-term/options/${tag}`
      )
      .subscribe(
        (res: MultiTermOption[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public fetchMultiTermResults(
    term: string,
    callback: (results: MultiTermPlate[]) => void
  ): void {
    this.httpClient
      .get<MultiTermPlate[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/multi-term/${term}/results`
      )
      .subscribe(
        (res: MultiTermPlate[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public getNameCountries(callback: (results: Country[]) => void): void {
    this.httpClient
      .get<Country[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/name/countries`
      )
      .subscribe(
        (res: Country[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public fetchNamePlates(
    pageIndex: number,
    countryCode: string,
    firstCharacter: string,
    callback: (results: NamePlateResponse) => void
  ): void {
    this.httpClient
      .get<NamePlateResponse>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/name/results/${countryCode}/${firstCharacter}`,
        {
          headers: new HttpHeaders({
            pageIndex: pageIndex.toString(),
          }),
        }
      )
      .subscribe(
        (res: NamePlateResponse) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public hideNamePlate(id: string): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/name/${id}/hide`
      )
      .subscribe(
        () => {},
        () => alert('error')
      );
  }

  public hideMTPlate(id: string): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/search/multi-term/${id}/hide`
      )
      .subscribe(
        () => {},
        () => alert('error')
      );
  }

  public searchWildcard(
    term: string,
    callback: (results: Registration[]) => void
  ): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search-wildcard/${term}`
      )
      .subscribe(
        (res: Registration[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchSynonym(
    search: string,
    callback: (results: SynonymResult[]) => void
  ): void {
    if (search == this.lastSynonymSearch) {
      callback(this.lastSynonymResults);
      return;
    }
    this.httpClient
      .get<SynonymResult[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/search-synonym/${search}`
      )
      .subscribe(
        (res: SynonymResult[]) => {
          this.lastSynonymSearch = search;
          this.lastSynonymResults = res;
          callback(res);
        },
        () => callback(null)
      );
  }

  public searchBYO(
    style: string,
    prefix: string,
    numbers: string,
    letters: string,
    callback: (results: Registration[]) => void
  ): void {
    this.httpClient
      .get<Registration[]>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/byo-search/${style}/${prefix}/${numbers}/${letters}`
      )
      .subscribe(
        (res: Registration[]) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public getBYOTerm(term: string, callback: (result: BYOTermResponse) => void) {
    this.httpClient
      .get<BYOTermResponse>(
        `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/byo-term/${term}`
      )
      .subscribe(
        (res: BYOTermResponse) => {
          callback(res);
        },
        () => callback(null)
      );
  }

  public scorePlate(plate: string, term: string): Observable<any> {
    return this.httpClient.get<any>(
      `${HTTPCONSTANTS.platoProtocol}${HTTPCONSTANTS.platoBaseAddress}/score/${plate}/${term}`
    );
  }
}
