
import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  private productService = inject(ProductService);

  // Signal to maintain products state
  products = signal<Product[]>([]);

  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (data) => {

        this.products.set(data);

        console.log('Products loaded:', this.products().length);

      },

      error: (error) => {
        console.error('API Error:', error);
      }

    });
  }
}
