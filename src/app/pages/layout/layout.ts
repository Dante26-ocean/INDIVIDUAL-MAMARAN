import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router'
import Swal from 'sweetalert2';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  constructor(private router: Router){}

  logout(event: Event) {
    event.preventDefault();

    Swal.fire({
      icon: "warning",
      title: "Are you sure you want to Leave?",
      text: "(you will be logout into this webiste.)",
      background: "#0F1F33",
      color:"#E7F0FA",
      showCancelButton:true,
      confirmButtonText: "Yes!",
      confirmButtonColor: "#355E3B",
      cancelButtonText: "Cancle",
      cancelButtonColor: "#800000",
      customClass: {
            popup: "appear"
          }
    })
    .then((result) =>{
      if (result.isConfirmed){
      this.router.navigate(['/login']);
      }
    })
  }

}
