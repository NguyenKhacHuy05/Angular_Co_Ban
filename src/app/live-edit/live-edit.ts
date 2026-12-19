import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-live-edit',
  imports: [FormsModule],
  templateUrl: './live-edit.html',
  styleUrl: './live-edit.css',
})
export class LiveEdit {
  username:string ="";
  nameDel(): void{
    this.username = "";
  }
  role:string ="";
  selectAdmin(): void{
    this.role = "admin";
  }
  selectEditor(): void{
    this.role = "editor";
  }
  selectGuest(): void{
    this.role = "guest";
  }
}
