import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-sidebar',
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-sidebar.html',
  styleUrl: './filter-sidebar.css'
})
export class FilterSidebar implements OnInit {
  @Output() filterChange = new EventEmitter<any>();

  priceMin = 50000;
  priceMax = 5000000;
  selectedMakes: string[] = [];
  selectedBodyTypes: string[] = [];
  selectedFuelTypes: string[] = [];
  selectedTransmissions: string[] = [];
  yearMin = 2010;
  yearMax = 2024;
  selectedKmRanges: string[] = [];
  selectedOwners: number[] = [];
  selectedColors: string[] = [];
  selectedLocations: string[] = [];
  selectedSeatingCapacities: number[] = [];
  sortBy = '';

  makes = ['Maruti Suzuki', 'Hyundai', 'Honda', 'Tata', 'Mahindra', 'Toyota', 'Ford', 'Volkswagen', 'Renault', 'Kia'];
  bodyTypes = ['Hatchback', 'Sedan', 'SUV', 'MUV', 'Coupe', 'Convertible'];
  fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
  transmissions = ['Manual', 'Automatic'];
  kmRanges = ['0-20000', '20000-40000', '40000-60000', '60000-80000', '80000+'];
  owners = [1, 2, 3, 4];
  colors = ['White', 'Black', 'Silver', 'Red', 'Blue', 'Gray', 'Brown'];
  locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
  seatingCapacities = [2, 4, 5, 7, 8];
  sortOptions = [
    { value: 'price-low-high', label: 'Price: Low to High' },
    { value: 'price-high-low', label: 'Price: High to Low' },
    { value: 'year-new-old', label: 'Year: Newest First' },
    { value: 'year-old-new', label: 'Year: Oldest First' },
    { value: 'km-low-high', label: 'KM: Low to High' }
  ];

  ngOnInit() {
    this.applyFilters();
  }

  toggleSelection(array: any[], value: any): void {
    const index = array.indexOf(value);
    if (index > -1) {
      array.splice(index, 1);
    } else {
      array.push(value);
    }
    this.applyFilters();
  }

  applyFilters(): void {
    this.filterChange.emit({
      priceMin: this.priceMin,
      priceMax: this.priceMax,
      makes: this.selectedMakes,
      bodyTypes: this.selectedBodyTypes,
      fuelTypes: this.selectedFuelTypes,
      transmissions: this.selectedTransmissions,
      yearMin: this.yearMin,
      yearMax: this.yearMax,
      kmRange: this.selectedKmRanges,
      owners: this.selectedOwners,
      colors: this.selectedColors,
      locations: this.selectedLocations,
      seatingCapacities: this.selectedSeatingCapacities,
      sortBy: this.sortBy
    });
  }

  clearFilters(): void {
    this.priceMin = 50000;
    this.priceMax = 5000000;
    this.selectedMakes = [];
    this.selectedBodyTypes = [];
    this.selectedFuelTypes = [];
    this.selectedTransmissions = [];
    this.yearMin = 2010;
    this.yearMax = 2024;
    this.selectedKmRanges = [];
    this.selectedOwners = [];
    this.selectedColors = [];
    this.selectedLocations = [];
    this.selectedSeatingCapacities = [];
    this.sortBy = '';
    this.applyFilters();
  }

  formatPrice(value: number): string {
    return '₹' + (value / 100000).toFixed(1) + 'L';
  }
}
