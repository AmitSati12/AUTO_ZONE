import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { Header } from './app/components/header/header';
import { Footer } from './app/components/footer/footer';
import { Home } from './app/pages/home/home';
import { Listings } from './app/pages/listings/listings';
import { CarDetail } from './app/pages/car-detail/car-detail';
import { Checkout } from './app/pages/checkout/checkout';
import { Confirmation } from './app/pages/confirmation/confirmation';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'listings', component: Listings },
  { path: 'car-detail/:id', component: CarDetail },
  { path: 'checkout/:id', component: Checkout },
  { path: 'confirmation', component: Confirmation },
  { path: '**', redirectTo: '/home' }
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="app">
      <app-header></app-header>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .app {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .main-content {
      flex: 1;
    }
  `]
})
export class App {}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes)
  ]
});
