import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../cart-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-my-order',
  imports: [CommonModule],
  templateUrl: './my-order.html',
  styleUrl: './my-order.css',
})
export class MyOrder {

  cart: any[] = [];

  constructor(private cartService: CartService, private router: Router) {
    this.cart = this.cartService.getCart();
  }

  removeFromCart(index: number) {
    this.cartService.removeFromCart(index);
  }

  checkout() {
    this.cartService.completeOrder();
    this.cart = this.cartService.getCart();
    
    Swal.fire({
      title: "Order Purchase",
      text: "(Your order has been archived in  the recents)",
      icon: "success",
      background: "#E7F0FA",
      color: "#0F1F33",
      confirmButtonText: "OK",
      confirmButtonColor: "#5d3013",
      customClass: {
        popup: "appear"
          }
    })



    this.router.navigate(['/order-history']); 
  }

}