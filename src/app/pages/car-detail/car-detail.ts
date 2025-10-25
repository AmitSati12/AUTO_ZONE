import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarDataService } from '../../services/car-data.service';
import { Car } from '../../models/car.interface';
import { CarCard } from '../../components/car-card/car-card';

@Component({
  selector: 'app-car-detail',
  imports: [CommonModule, RouterLink, FormsModule, CarCard],
  templateUrl: './car-detail.html',
  styleUrl: './car-detail.css'
})
export class CarDetail implements OnInit {
  car: Car | undefined;
  similarCars: Car[] = [];
  selectedImage = 0;
  
  loanAmount = 0;
  downPayment = 0;
  interestRate = 10.5;
  tenure = 36;
  monthlyEMI = 0;

  tenureOptions = [
    { value: 12, label: '12 months' },
    { value: 24, label: '24 months' },
    { value: 36, label: '36 months' },
    { value: 48, label: '48 months' },
    { value: 60, label: '60 months' }
  ];

  constructor(
    private route: ActivatedRoute,
    private carDataService: CarDataService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const carId = +params['id'];
      this.car = this.carDataService.getCarById(carId);
      if (this.car) {
        this.loanAmount = this.car.price;
        this.downPayment = Math.round(this.car.price * 0.2);
        this.calculateEMI();
        this.similarCars = this.carDataService.getSimilarCars(carId);
      }
    });
  }

  selectImage(index: number): void {
    this.selectedImage = index;
  }

  calculateEMI(): void {
    const principal = this.loanAmount - this.downPayment;
    const monthlyRate = this.interestRate / 12 / 100;
    const numberOfPayments = this.tenure;
    
    if (monthlyRate === 0) {
      this.monthlyEMI = principal / numberOfPayments;
    } else {
      this.monthlyEMI = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments) / 
                        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }
  }

  formatPrice(price: number): string {
    return '₹' + (price / 100000).toFixed(2) + 'L';
  }

  formatKm(km: number): string {
    return (km / 1000).toFixed(0) + 'k km';
  }
}
