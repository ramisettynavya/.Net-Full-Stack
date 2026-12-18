
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { users } from '../../models/usermodel'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';
  role: string = 'Employee';

  errorMessage: string = '';

  constructor(private router: Router) {}

 login() {

  this.errorMessage = '';
  console.log('Users Array:', users);
  console.log('Email Match:', users[0].email === this.email);
console.log('Password Match:', users[0].password === this.password);
console.log('Role Match:', users[0].role === this.role);

  const user = users.find(
    u => u.email.trim() === this.email.trim() &&
         u.password === this.password &&
         u.role === this.role
  );

  console.log('Entered Email:', this.email);
  console.log('Entered Password:', this.password);
  console.log('Selected Role:', this.role);
  console.log('Matched User:', user);

  if (user) {

    localStorage.setItem('currentUser', JSON.stringify(user));

    if (user.role === 'Admin') {
      this.router.navigate(['/admin/dashboard']);
    }
    else {
      this.router.navigate(['/employee/dashboard']);
    }

  } else {
    this.errorMessage = 'Invalid Email, Password or Role!';
  }
}
}
