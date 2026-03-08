import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../cart-service';


@Component({
  selector: 'app-order-history',
  imports: [CommonModule],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css',
})
export class OrderHistory {

  orderHistory: any[] = [];

  constructor(private cartService: CartService) {
    this.orderHistory = this.cartService.getOrderHistory();
  }

}