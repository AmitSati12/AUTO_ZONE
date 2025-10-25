import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation implements OnInit {
  orderData: any = null;
  orderId = '';

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.orderData = navigation.extras.state['order'];
    }
  }

  ngOnInit() {
    if (!this.orderData) {
      this.router.navigate(['/home']);
      return;
    }
    this.orderId = 'AH' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }
}
