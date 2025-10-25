import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeroSection } from '../../components/hero-section/hero-section';
import { CarCard } from '../../components/car-card/car-card';
import { CarDataService } from '../../services/car-data.service';
import { Car } from '../../models/car.interface';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, HeroSection, CarCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  featuredCars: Car[] = [];
  popularBrands = [
    { name: 'Maruti Suzuki', count: 25 },
    { name: 'Hyundai', count: 20 },
    { name: 'Honda', count: 15 },
    { name: 'Tata', count: 10 },
    { name: 'Mahindra', count: 8 },
    { name: 'Toyota', count: 7 }
  ];

  benefits = [
    { title: '140-Point Inspection', description: 'Every car thoroughly inspected', icon: '✓' },
    { title: '7-Day Return', description: 'Money-back guarantee', icon: '↻' },
    { title: 'Instant Payment', description: 'Quick and secure transactions', icon: '₹' }
  ];

  testimonials = [
    { name: 'Rajesh Kumar', location: 'Mumbai', text: 'Amazing experience! Found my dream car at the best price.', rating: 5 },
    { name: 'Priya Sharma', location: 'Delhi', text: 'Professional service and transparent pricing. Highly recommended!', rating: 5 },
    { name: 'Amit Patel', location: 'Bangalore', text: 'The inspection report gave me complete confidence in my purchase.', rating: 5 }
  ];

  constructor(private carDataService: CarDataService) {}

  ngOnInit() {
    this.featuredCars = this.carDataService.getFeaturedCars();
  }
}
