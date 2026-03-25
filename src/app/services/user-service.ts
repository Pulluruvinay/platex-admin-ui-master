import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from '../http/http-constants';
import { Registration } from '../models/registration';
import { UserDetails } from '../models/userDetails';
import { UserFavourite } from '../models/userFavourite';

@Injectable({ providedIn: 'root' })
export class UserService {
  public favouritesUpdated: EventEmitter<Registration[]> = new EventEmitter<
    Registration[]
  >();

  public userFavourites: Registration[] = [];

  constructor(private http: HttpClient) {}

  public getUserDetails(): Observable<UserDetails> {
    return this.makeGetUserDetailsRequest();
  }

  public updateUserDetails(userDetails: UserDetails): Observable<UserDetails> {
    return this.makeUpdateUserDetailsRequest(userDetails);
  }

  public getUserFavourites(
    callback: (favourites: Registration[]) => void
  ): void {
    this.makeGetFavouriteRequest().subscribe((_) => {
      this.userFavourites = _;
      callback(_);
    });
  }

  public favouriteRegistration(
    registration: Registration,
    callback: (favourites: Registration[]) => void = () => {}
  ) {
    this.makeFavouriteRequest(registration.registration).subscribe(
      (_: Registration[]) => {
        this.userFavourites = _;
        this.favouritesUpdated.emit(_);
        callback(_);
      }
    );
  }

  // Http

  private makeGetUserDetailsRequest(): Observable<UserDetails> {
    return this.http.get<UserDetails>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/userdetails`
    );
  }

  private makeUpdateUserDetailsRequest(
    userDetails: UserDetails
  ): Observable<UserDetails> {
    return this.http.put<UserDetails>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/userdetails/update`,
      userDetails
    );
  }

  private makeGetFavouriteRequest(): Observable<Registration[]> {
    return this.http.get<Registration[]>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/userdetails/favourites`
    );
  }

  private makeFavouriteRequest(
    registration: string
  ): Observable<Registration[]> {
    return this.http.get<Registration[]>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/userdetails/favourite/${registration}`
    );
  }
}
