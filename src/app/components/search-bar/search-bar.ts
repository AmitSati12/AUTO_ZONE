import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
  @Output() search = new EventEmitter<any>();
  
  searchQuery = '';
  selectedMake = '';
  selectedPriceRange = '';
  selectedLocation = '';

  makes = ['Maruti Suzuki', 'Hyundai', 'Honda', 'Tata', 'Mahindra', 'Toyota', 'Ford'];
  priceRanges = ['Under 3L', '3L - 5L', '5L - 10L', '10L - 15L', 'Above 15L'];
  locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'];

  constructor(private router: Router) {}

  onSearch(): void {
    this.router.navigate(['/listings'], {
      queryParams: {
        query: this.searchQuery || undefined,
        make: this.selectedMake || undefined,
        priceRange: this.selectedPriceRange || undefined,
        location: this.selectedLocation || undefined
      }
    });
  }
}
