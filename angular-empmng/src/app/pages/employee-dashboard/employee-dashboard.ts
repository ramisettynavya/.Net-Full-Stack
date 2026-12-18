
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employee = {
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    department: 'IT',
    designation: 'Software Developer'
  };

  tasks = [
    {
      id: 1,
      title: 'Complete Angular Assignment',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Develop Login Page',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Implement Route Guards',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Create Employee Dashboard',
      status: 'Pending'
    }
  ];

}
