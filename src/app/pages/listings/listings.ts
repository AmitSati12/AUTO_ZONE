import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FilterSidebar } from '../../components/filter-sidebar/filter-sidebar';
import { CarCard } from '../../components/car-card/car-card';
import { CarDataService } from '../../services/car-data.service';
import { Car } from '../../models/car.interface';

@Component({
  selector: 'app-listings',
  imports: [CommonModule, FilterSidebar, CarCard],
  templateUrl: './listings.html',
  styleUrl: './listings.css'
})
export class Listings implements OnInit {
  cars: Car[] = [];
  currentPage = 1;
  carsPerPage = 20;
  totalPages = 1;
  showMobileFilters = false;

  constructor(
    private carDataService: CarDataService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.carDataService.filteredCars$.subscribe(filtered => {
      this.cars = filtered;
      this.totalPages = Math.ceil(this.cars.length / this.carsPerPage);
    });

    this.route.queryParams.subscribe(params => {
      if (params['make']) {
        this.onFilterChange({ makes: [params['make']] });
      }
    });
  }

  onFilterChange(filters: any): void {
    this.carDataService.filterCars(filters);
    this.currentPage = 1;
  }

  get paginatedCars(): Car[] {
    const start = (this.currentPage - 1) * this.carsPerPage;
    const end = start + this.carsPerPage;
    return this.cars.slice(start, end);
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMobileFilters(): void {
    this.showMobileFilters = !this.showMobileFilters;
  }
}
