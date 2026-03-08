import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface Person {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class User {
  getProduct() {
    throw new Error('Method not implemented.');
  }

  private host = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<Person[]> {
    return this.http.get<Person[]>(this.host);
  }

}