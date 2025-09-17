import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductService, Product } from '../services/product.service'


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule],
  templateUrl: './products.html',
  styleUrl: './products.css'  
})

export class Products implements OnInit {
  products: Product[] = [];

  page: number = 1;
  itemsPerPage: number = 12;

  loading = true;
  error = "";

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.log("Error fetching productos", err);
        this.error = "Failed to load products.";
        this.loading = false;
      },
    })
  }

}
