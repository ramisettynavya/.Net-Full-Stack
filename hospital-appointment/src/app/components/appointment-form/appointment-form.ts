import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentModel } from '../../models/appointmentmodel';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html'
})
export class AppointmentForm {

  @Output() appointmentBooked = new EventEmitter<AppointmentModel>();

  @ViewChild('patientInput') patientInput!: ElementRef;

  @ViewChild('appointmentForm') appointmentForm!: NgForm;

  patient = {
    patientName: '',
    email: '',
    phone: '',
    age: null as number | null,
    gender: '',
    department: '',
    doctor: '',
    date: '',
    time: '',
    reason: '',
    terms: false
  };

  today = new Date().toLocaleDateString('en-CA');

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': ['Dr. Ravi', 'Dr. Suresh'],
    'Cardiology': ['Dr. Priya', 'Dr. Kumar'],
    'Dermatology': ['Dr. Anjali', 'Dr. Meena'],
    'Orthopedics': ['Dr. Arjun', 'Dr. Ramesh'],
    'Neurology': ['Dr. Kiran', 'Dr. Lakshmi']
  };

  availableDoctors: string[] = [];

  departmentChanged() {
    this.availableDoctors = this.doctors[this.patient.department] || [];
    this.patient.doctor = '';
  }

  submitAppointment(form: NgForm) {

    if (form.invalid) {
      return;
    }

    const newAppointment: AppointmentModel = {
      id: Date.now(),
      patientName: this.patient.patientName,
      email: this.patient.email,
      phone: this.patient.phone,
      age: this.patient.age!,
      gender: this.patient.gender,
      department: this.patient.department,
      doctor: this.patient.doctor,
      date: this.patient.date,
      time: this.patient.time,
      reason: this.patient.reason,
      status: 'Confirmed'
    };

    this.appointmentBooked.emit(newAppointment);

    this.resetAppointmentForm();
  }

  resetAppointmentForm() {

    this.patient = {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctor: '',
      date: '',
      time: '',
      reason: '',
      terms: false
    };

    this.availableDoctors = [];

    this.appointmentForm?.resetForm(this.patient);
  }

  focusPatientName() {
    this.patientInput.nativeElement.focus();
  }
}