import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppointmentModel } from '../../models/appointmentmodel';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html'
})
export class AppointmentList {

  @Input() appointments: AppointmentModel[] = [];

  @Output() cancelAppointment = new EventEmitter<number>();

  searchText = '';

  selectedDepartment = '';

  get filteredAppointments() {

    return this.appointments.filter(a =>

      a.patientName.toLowerCase().includes(
        this.searchText.toLowerCase()
      ) &&

      (this.selectedDepartment === '' ||
       a.department === this.selectedDepartment)

    );

  }

  cancel(id: number) {
    this.cancelAppointment.emit(id);
  }
}