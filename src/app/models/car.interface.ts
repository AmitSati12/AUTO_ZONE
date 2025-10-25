export interface Car {
  id: number;
  make: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  kmDriven: number;
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'Electric' | 'Hybrid';
  transmission: 'Manual' | 'Automatic';
  owners: number;
  bodyType: 'Hatchback' | 'Sedan' | 'SUV' | 'MUV' | 'Coupe' | 'Convertible';
  color: string;
  location: string;
  seatingCapacity: number;
  images: string[];
  features: string[];
  engineDisplacement: string;
  maxPower: string;
  maxTorque: string;
  mileage: string;
  insuranceValid: boolean;
  insuranceType: string;
  rtoLocation: string;
  inspectionScore: number;
  certified: boolean;
  isFeatured: boolean;
}

export interface FilterOptions {
  priceRange: { min: number; max: number };
  makes: string[];
  bodyTypes: string[];
  fuelTypes: string[];
  transmissions: string[];
  yearRange: { min: number; max: number };
  kmRanges: string[];
  owners: number[];
  colors: string[];
  locations: string[];
  seatingCapacities: number[];
  insuranceTypes: string[];
  sortBy: string;
}
