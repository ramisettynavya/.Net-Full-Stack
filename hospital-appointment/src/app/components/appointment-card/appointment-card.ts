import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppointmentModel } from '../../models/appointmentmodel';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  templateUrl: './appointment-card.html',
  imports:[NgClass]
})
export class AppointmentCard {

  @Input() appointment!: AppointmentModel;

  @Output() cancelAppointment = new EventEmitter<number>();

  cancel() {
    this.cancelAppointment.emit(this.appointment.id);
  }
}