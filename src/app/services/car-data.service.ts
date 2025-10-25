import { Injectable } from '@angular/core';
import { Car } from '../models/car.interface';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarDataService {
  private cars: Car[] = [];
  private filteredCarsSubject = new BehaviorSubject<Car[]>([]);
  public filteredCars$ = this.filteredCarsSubject.asObservable();

  constructor() {
    this.initializeCars();
    this.filteredCarsSubject.next(this.cars);
  }

  private initializeCars(): void {
    const makes = [
      { name: 'Maruti Suzuki', models: ['Swift', 'Baleno', 'WagonR', 'Alto', 'Dzire', 'Vitara Brezza', 'Ertiga'], count: 25 },
      { name: 'Hyundai', models: ['i20', 'Creta', 'Verna', 'Grand i10', 'Venue', 'Elantra'], count: 20 },
      { name: 'Honda', models: ['City', 'Amaze', 'Jazz', 'CR-V', 'Civic', 'WR-V'], count: 15 },
      { name: 'Tata', models: ['Nexon', 'Harrier', 'Altroz', 'Tiago', 'Tigor', 'Safari'], count: 10 },
      { name: 'Mahindra', models: ['Scorpio', 'XUV500', 'XUV700', 'Thar', 'Bolero'], count: 8 },
      { name: 'Toyota', models: ['Innova', 'Fortuner', 'Glanza', 'Yaris', 'Urban Cruiser'], count: 7 },
      { name: 'Ford', models: ['EcoSport', 'Figo', 'Aspire', 'Endeavour'], count: 5 },
      { name: 'Volkswagen', models: ['Polo', 'Vento', 'Tiguan'], count: 4 },
      { name: 'Renault', models: ['Kwid', 'Duster', 'Captur'], count: 3 },
      { name: 'Kia', models: ['Seltos', 'Sonet', 'Carnival'], count: 3 }
    ];

    const bodyTypes: Car['bodyType'][] = ['Hatchback', 'Sedan', 'SUV', 'MUV', 'Coupe', 'Convertible'];
    const fuelTypes: Car['fuelType'][] = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
    const transmissions: Car['transmission'][] = ['Manual', 'Automatic'];
    const colors = ['White', 'Black', 'Silver', 'Red', 'Blue', 'Gray', 'Brown', 'Orange', 'Green'];
    const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
    const variants = ['Base', 'VXi', 'ZXi', 'LXi', 'Sportz', 'SX', 'ZX', 'VX', 'EX', 'SV'];
    const features = [
      'Air Conditioning', 'Power Steering', 'Power Windows', 'ABS', 'Airbags',
      'Alloy Wheels', 'Fog Lights', 'Rear Parking Sensors', 'Touchscreen Infotainment',
      'Bluetooth Connectivity', 'Steering Mounted Controls', 'Automatic Climate Control',
      'Keyless Entry', 'Push Button Start', 'Sunroof', 'Leather Seats', 'Cruise Control'
    ];

    let carId = 1;

    makes.forEach(make => {
      for (let i = 0; i < make.count; i++) {
        const model = make.models[Math.floor(Math.random() * make.models.length)];
        const year = 2010 + Math.floor(Math.random() * 15);
        const kmDriven = 5000 + Math.floor(Math.random() * 95000);
        const owners = Math.ceil(Math.random() * 4);
        const bodyType = bodyTypes[Math.floor(Math.random() * bodyTypes.length)];
        const fuelType = fuelTypes[Math.floor(Math.random() * fuelTypes.length)];
        const transmission = transmissions[Math.floor(Math.random() * transmissions.length)];

        let basePrice = 150000 + Math.floor(Math.random() * 800000);
        if (year > 2020) basePrice += 300000;
        if (make.name === 'Toyota' || make.name === 'Honda') basePrice += 100000;

        const seatingCapacity = bodyType === 'MUV' ? (Math.random() > 0.5 ? 7 : 8) :
                                bodyType === 'SUV' ? (Math.random() > 0.5 ? 5 : 7) : 5;

        const selectedFeatures = features
          .sort(() => Math.random() - 0.5)
          .slice(0, 8 + Math.floor(Math.random() * 5));

        const images = Array(6).fill('').map((_, idx) =>
          `https://images.unsplash.com/photo-${1549317661227 + idx}-c30ccd18c571?w=800&h=450&fit=crop`
        );

        this.cars.push({
          id: carId++,
          make: make.name,
          model: model,
          variant: variants[Math.floor(Math.random() * variants.length)],
          year: year,
          price: basePrice,
          kmDriven: kmDriven,
          fuelType: fuelType,
          transmission: transmission,
          owners: owners,
          bodyType: bodyType,
          color: colors[Math.floor(Math.random() * colors.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          seatingCapacity: seatingCapacity,
          images: images,
          features: selectedFeatures,
          engineDisplacement: `${1000 + Math.floor(Math.random() * 2000)} cc`,
          maxPower: `${70 + Math.floor(Math.random() * 150)} bhp`,
          maxTorque: `${100 + Math.floor(Math.random() * 250)} Nm`,
          mileage: `${12 + Math.floor(Math.random() * 18)} kmpl`,
          insuranceValid: Math.random() > 0.3,
          insuranceType: Math.random() > 0.5 ? 'Comprehensive' : 'Third Party',
          rtoLocation: locations[Math.floor(Math.random() * locations.length)],
          inspectionScore: 110 + Math.floor(Math.random() * 30),
          certified: Math.random() > 0.4,
          isFeatured: Math.random() > 0.85
        });
      }
    });
  }

  getAllCars(): Car[] {
    return [...this.cars];
  }

  getCarById(id: number): Car | undefined {
    return this.cars.find(car => car.id === id);
  }

  getFeaturedCars(): Car[] {
    return this.cars.filter(car => car.isFeatured).slice(0, 10);
  }

  filterCars(filters: any): void {
    let filtered = [...this.cars];

    if (filters.priceMin !== undefined && filters.priceMax !== undefined) {
      filtered = filtered.filter(car => car.price >= filters.priceMin && car.price <= filters.priceMax);
    }

    if (filters.makes && filters.makes.length > 0) {
      filtered = filtered.filter(car => filters.makes.includes(car.make));
    }

    if (filters.bodyTypes && filters.bodyTypes.length > 0) {
      filtered = filtered.filter(car => filters.bodyTypes.includes(car.bodyType));
    }

    if (filters.fuelTypes && filters.fuelTypes.length > 0) {
      filtered = filtered.filter(car => filters.fuelTypes.includes(car.fuelType));
    }

    if (filters.transmissions && filters.transmissions.length > 0) {
      filtered = filtered.filter(car => filters.transmissions.includes(car.transmission));
    }

    if (filters.yearMin && filters.yearMax) {
      filtered = filtered.filter(car => car.year >= filters.yearMin && car.year <= filters.yearMax);
    }

    if (filters.owners && filters.owners.length > 0) {
      filtered = filtered.filter(car => filters.owners.includes(car.owners));
    }

    if (filters.colors && filters.colors.length > 0) {
      filtered = filtered.filter(car => filters.colors.includes(car.color));
    }

    if (filters.locations && filters.locations.length > 0) {
      filtered = filtered.filter(car => filters.locations.includes(car.location));
    }

    if (filters.seatingCapacities && filters.seatingCapacities.length > 0) {
      filtered = filtered.filter(car => filters.seatingCapacities.includes(car.seatingCapacity));
    }

    if (filters.kmRange) {
      const ranges: { [key: string]: [number, number] } = {
        '0-20000': [0, 20000],
        '20000-40000': [20000, 40000],
        '40000-60000': [40000, 60000],
        '60000-80000': [60000, 80000],
        '80000+': [80000, 1000000]
      };

      if (filters.kmRange.length > 0) {
        filtered = filtered.filter(car => {
          return filters.kmRange.some((range: string) => {
            const [min, max] = ranges[range];
            return car.kmDriven >= min && car.kmDriven < max;
          });
        });
      }
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-low-high':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high-low':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'year-new-old':
          filtered.sort((a, b) => b.year - a.year);
          break;
        case 'year-old-new':
          filtered.sort((a, b) => a.year - b.year);
          break;
        case 'km-low-high':
          filtered.sort((a, b) => a.kmDriven - b.kmDriven);
          break;
      }
    }

    this.filteredCarsSubject.next(filtered);
  }

  searchCars(query: string): Car[] {
    const searchTerm = query.toLowerCase();
    return this.cars.filter(car =>
      car.make.toLowerCase().includes(searchTerm) ||
      car.model.toLowerCase().includes(searchTerm) ||
      car.variant.toLowerCase().includes(searchTerm) ||
      car.location.toLowerCase().includes(searchTerm)
    );
  }

  getSimilarCars(carId: number): Car[] {
    const car = this.getCarById(carId);
    if (!car) return [];

    return this.cars
      .filter(c =>
        c.id !== carId &&
        (c.make === car.make || c.bodyType === car.bodyType) &&
        Math.abs(c.price - car.price) < 200000
      )
      .slice(0, 8);
  }
}
