import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Product} from '../models/product';
import {CurrencyPipe, DatePipe, NgIf, UpperCasePipe} from '@angular/common';
import {DiscountPipe} from '../pipes/discount-pipe';
import {StockColorPipe} from '../pipes/stock-color-pipe';
import {ShowDetailsOnHoverDirective} from '../directives/show-details-on-hover';
import {HoverHighlightDirective} from '../directives/hover-highlight';

@Component({
  selector: 'app-product-list-item',
  imports: [NgIf, CurrencyPipe, UpperCasePipe, DatePipe, DiscountPipe, StockColorPipe, ShowDetailsOnHoverDirective, HoverHighlightDirective],
  templateUrl: './product-list-item.html',
  styleUrl: './product-list-item.css'
})
export class ProductListItem {
  @Input() product!: Product;
  @Output() itemSelected = new EventEmitter<number>();
  onSelect() {
    console.log('Emitting ID:', this.product.id);
    this.itemSelected.emit(this.product.id);
}
}
