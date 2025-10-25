import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarDataService } from '../../services/car-data.service';
import { Car } from '../../models/car.interface';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {
  checkoutForm: FormGroup;
  car: Car | undefined;
  registrationFee = 5000;
  inspectionFee = 1000;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private carDataService: CarDataService
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      city: ['', Validators.required],
      addressLine1: ['', Validators.required],
      addressLine2: [''],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      state: ['', Validators.required],
      financingOption: ['full', Validators.required],
      loanAmount: [0],
      tenure: [36],
      interestRate: [10.5],
      testDrive: [false],
      testDriveDate: [''],
      testDriveTime: [''],
      termsAccepted: [false, Validators.requiredTrue]
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const carId = +params['id'];
      this.car = this.carDataService.getCarById(carId);
      if (this.car) {
        this.checkoutForm.patchValue({
          loanAmount: this.car.price
        });
      }
    });

    this.checkoutForm.get('testDrive')?.valueChanges.subscribe(value => {
      if (value) {
        this.checkoutForm.get('testDriveDate')?.setValidators(Validators.required);
        this.checkoutForm.get('testDriveTime')?.setValidators(Validators.required);
      } else {
        this.checkoutForm.get('testDriveDate')?.clearValidators();
        this.checkoutForm.get('testDriveTime')?.clearValidators();
      }
      this.checkoutForm.get('testDriveDate')?.updateValueAndValidity();
      this.checkoutForm.get('testDriveTime')?.updateValueAndValidity();
    });
  }

  get totalAmount(): number {
    if (!this.car) return 0;
    return this.car.price + this.registrationFee + this.inspectionFee;
  }

  get monthlyEMI(): number {
    if (this.checkoutForm.value.financingOption !== 'finance') return 0;
    
    const principal = this.checkoutForm.value.loanAmount;
    const monthlyRate = this.checkoutForm.value.interestRate / 12 / 100;
    const tenure = this.checkoutForm.value.tenure;
    
    return principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) / 
           (Math.pow(1 + monthlyRate, tenure) - 1);
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.router.navigate(['/confirmation'], {
        state: { 
          order: {
            car: this.car,
            customer: this.checkoutForm.value,
            total: this.totalAmount
          }
        }
      });
    } else {
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
    }
  }

  goBack() {
    if (this.car) {
      this.router.navigate(['/car-detail', this.car.id]);
    }
  }
}
