
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { StudentData } from '../../models/studentsModel';
import { StudentType } from '../../types/studentsType';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {

  activatedRoute = inject(ActivatedRoute);

  paramsId: number = 0;

  studentDetails: StudentType | undefined;

  allstudents: StudentType[] = StudentData;

  constructor() {

    this.paramsId = Number(
      this.activatedRoute.snapshot.paramMap.get('id')
    );

    this.studentDetails = this.allstudents.find(
      student => student.id === this.paramsId
    );

  }

}
