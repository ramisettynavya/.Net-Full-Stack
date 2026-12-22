
import { Injectable } from '@angular/core';
import { Application } from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  applications: Application[] = [];

  addApplication(application: Application) {
    application.id = this.applications.length + 1;
    this.applications.push(application);
  }

  getAllApplications() {
    return this.applications;
  }

  getApplicationById(id: number) {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: number) {
    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }

}
