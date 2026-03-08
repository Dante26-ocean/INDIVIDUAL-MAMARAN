import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  orders: any[] = [];

  addOrder(product: any) {
    this.orders.push(product);
  }

  getOrders() {
    return this.orders;
  }

  deleteOrder(index: number) {
    this.orders.splice(index, 1);
  }

}