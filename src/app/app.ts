import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Country } from './country'; 
import { Weather } from './weather'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  countries: any[] = [];
  filteredCountries: any[] = [];
  searchText: string = '';

  selectedCountry: any = null;
  weather: any = null;

  constructor(
    private countryService: Country,
    private weatherService: Weather,
    private cd : ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.countryService.getCountries().subscribe({
      next: (data) => {
        console.log("Countries:", data);
        this.countries = data;
        this.filteredCountries = data;
      },
      error: (err) => console.error("API Error:", err)
    });
  }

  filterCountries() {
    if (!this.searchText) {
      this.filteredCountries = this.countries;
      return;
    }

    this.filteredCountries = this.countries.filter(c =>
      c.name?.common?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  showDetails(country: any) {
    this.selectedCountry = country;

    const lat = country.latlng?.[0];
    const lon = country.latlng?.[1];

    if (lat != null && lon != null) {
      this.weatherService.getWeather(lat, lon).subscribe({
        next: (data) => {
          console.log("Weather:", data);
          this.weather = {...data};
          this.cd.detectChanges();
        },
        error: (err) => console.error("Weather Error:", err)
      });
    }
  }

  goBack() {
    this.selectedCountry = null;
    this.weather = null;
  }

  getCurrency(currencies: any): string {
    if (!currencies) return '';
    return Object.values(currencies)
      .map((c: any) => c.name)
      .join(', ');
  }

}
