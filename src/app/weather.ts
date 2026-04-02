import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Weather {

  private apiKey = '2daa4fd5d5fef9b015e609f3ae9abee1'; // 🔴 replace this

  constructor(private http: HttpClient) {}

  getWeather(lat: number, lon: number) {
    return this.http.get<any>(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
    );
  }
}