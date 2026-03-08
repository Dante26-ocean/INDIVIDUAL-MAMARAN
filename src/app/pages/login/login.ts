import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { User } from '../user';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';

  constructor (private router: Router, private user:User) {}

  Login(){
    this.user.getUsers().subscribe(User=> {
      const user = User.find(
        person => person.username === this.username && person.password === this.password
      );
    
      if (user) {
        Swal.fire({
          title: "Login successfull!",
          icon: "success",
          background: "#E7F0FA",
          color: "#0F1F33",
          confirmButtonText: "OK",
          confirmButtonColor: "#5d3013",
          customClass: {
            popup: "appear"
          }
        }).then( (result) => {
          if (result.isConfirmed) {
            this.router.navigate(['/product-list']);
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Pardon, invalid password!",
          text: "(Please fill the blank)",
          background: "#E7F0FA",
          color: "#0F1F33",
          confirmButtonText: "OK",
          confirmButtonColor: "#5d3013",
          customClass: {
            popup: "appear"
          }
        })
      }
    });
  }
}
