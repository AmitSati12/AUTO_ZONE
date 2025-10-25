import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-hero-section',
  imports: [CommonModule, SearchBar],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css'
})
export class HeroSection {}
