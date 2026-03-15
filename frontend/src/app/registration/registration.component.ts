import { Component } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {

  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private userService: UserService) {}

  register(){

    const user = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.userService.register(user).subscribe(
      (response) => {
        console.log("Registration success:", response);
      },
      (error) => {
        console.log("Registration failed:", error);
      }
    );

  }

}