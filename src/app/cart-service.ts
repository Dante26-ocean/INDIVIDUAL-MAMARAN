import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart: any[] = [];
  orderHistory: any[] = [];  

  addToCart(product: any) {
    this.cart.push(product);
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  getCart() {
    return this.cart;
  }

  completeOrder() {

    this.orderHistory.push(...this.cart);
    this.cart = []; 
  }

  getOrderHistory() {
    return this.orderHistory;
  }
}