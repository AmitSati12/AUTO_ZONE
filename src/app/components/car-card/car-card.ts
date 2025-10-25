import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car } from '../../models/car.interface';

@Component({
  selector: 'app-car-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css'
})
export class CarCard {
  @Input() car!: Car;

  formatPrice(price: number): string {
    return '₹' + (price / 100000).toFixed(2) + 'L';
  }

  formatKm(km: number): string {
    return (km / 1000).toFixed(0) + 'k km';
  }
}
