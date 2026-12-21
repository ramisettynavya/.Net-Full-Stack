import { Component, Input } from '@angular/core';
import { AppointmentModel } from '../../models/appointmentmodel';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  templateUrl: './appointment-summary.html'
})
export class AppointmentSummary {

  @Input() appointments: AppointmentModel[] = [];

  get totalAppointments() {
    return this.appointments.length;
  }

  get confirmedAppointments() {
    return this.appointments.filter(
      a => a.status === 'Confirmed'
    ).length;
  }

  get cancelledAppointments() {
    return this.appointments.filter(
      a => a.status === 'Cancelled'
    ).length;
  }
}