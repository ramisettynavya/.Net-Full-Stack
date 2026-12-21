import { Component, ViewChild } from '@angular/core';

import { AppointmentModel } from '../../models/appointmentmodel';

import { AppointmentForm } from '../appointment-form/appointment-form';

import { AppointmentList } from '../appointment-list/appointment-list';

import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,

  imports: [
    AppointmentForm,
    AppointmentList,
    AppointmentSummary
  ],

  templateUrl: './appointments.html'
})
export class Appointments {

  appointments: AppointmentModel[] = [];

  @ViewChild(AppointmentForm)
  appointmentForm!: AppointmentForm;

  addAppointment(appointment: AppointmentModel) {

    this.appointments.push(appointment);

  }

  cancelAppointment(id: number) {

    const appointment = this.appointments.find(
      a => a.id === id
    );

    if (appointment) {
      appointment.status = 'Cancelled';
    }

  }

  clearForm() {

    this.appointmentForm.resetAppointmentForm();

  }

  focusPatientName() {

    this.appointmentForm.focusPatientName();

  }

}