import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Country {

  private url = 'https://restcountries.com/v3.1/all?fields=name,flags,capital,population,currencies,latlng';

  constructor(private http: HttpClient) {}

  getCountries() {
    return this.http.get<any[]>(this.url);
  }
}