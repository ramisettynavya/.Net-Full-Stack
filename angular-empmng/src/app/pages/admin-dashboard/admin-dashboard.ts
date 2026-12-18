
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { employees } from '../../models/employeemodel'; 

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  employeeList = employees;

  totalEmployees = this.employeeList.length;

  adminName = 'Admin';

}
