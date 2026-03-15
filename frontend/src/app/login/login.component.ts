import { Component } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';

  constructor(private userService: UserService) {}

  login() {

    const user = {
      email: this.email,
      password: this.password
    };

    this.userService.login(user).subscribe(
      (response) => {
        console.log("Login success:", response);
      },
      (error) => {
        console.log("Login failed:", error);
      }
    );

  }

}