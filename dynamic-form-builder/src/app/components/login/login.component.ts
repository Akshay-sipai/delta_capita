import { Component } from '@angular/core';
import { AuthService, Role } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
 selectedRole: Role = 'user'; 

  constructor(private authService: AuthService) {}

  login() {
    this.authService.login(this.selectedRole);
  }
}
