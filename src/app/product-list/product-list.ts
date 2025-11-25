import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Product} from '../models/product';
import {ProductListItem} from '../product-list-item/product-list-item';
import { NgForOf, NgIf } from '@angular/common';
import {ProductService} from '../services/product.service';
import {Router} from '@angular/router';
import {MatCard} from '@angular/material/card';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-product-list',
  imports: [ProductListItem, NgForOf, NgIf, MatCard, MatCardModule, MatButtonModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList implements OnInit {
  @Output() itemSelected = new EventEmitter<number>();
  products: Product[] = [];
  errorMessage = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (items) => (this.products = items),
      error: () => {
        this.errorMessage = 'Failed to load products. Please try again later.';
      }
    });
  }

  onEdit(id: number): void {
    this.router.navigate(['/modify', id]);
  }

  onDelete(id: number): void {
    this.productService.delete(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
      },
      error: () => {
        this.errorMessage = 'Error deleting product. Please try again.';
      }
    });
  }
  onSort(criteria: string): void {
    this.products.sort((a: any, b: any) => {
      if (a[criteria] < b[criteria]) return -1;
      if (a[criteria] > b[criteria]) return 1;
      return 0;
    });
  }

}
