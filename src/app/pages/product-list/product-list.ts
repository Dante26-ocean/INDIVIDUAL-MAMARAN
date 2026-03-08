import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../cart-service';


@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  constructor(private cartService: CartService){}

  addToCart(product:any){
    this.cartService.addToCart(product);
  }

}