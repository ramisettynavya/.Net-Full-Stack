
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application'; 
import { Application } from '../../models/application.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-applications',
  imports: [RouterLink,FormsModule],
  templateUrl: './applications.html',
  styleUrl: './applications.css'
})
export class Applications implements OnInit {

  applications: Application[] = [];
  searchText = '';

  constructor(private appService: ApplicationService) {}

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.applications = this.appService.getAllApplications();
  }

  get filteredApplications(): Application[] {
    return this.applications.filter(app =>
      app.personalInformation.fullName.toLowerCase().includes(this.searchText.toLowerCase()) ||
      app.personalInformation.email.toLowerCase().includes(this.searchText.toLowerCase()) ||
      app.professionalInformation.jobRole.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  deleteApplication(id: number) {
    if (confirm('Are you sure you want to delete this application?')) {
      this.appService.deleteApplication(id);
      this.loadApplications();
    }
  }
}
