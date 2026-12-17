
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { StudentData } from '../../models/studentsModel';
import { StudentType } from '../../types/studentsType';

import { StudentCard } from '../../components/student-card/student-card';

@Component({
  selector: 'app-students',
  imports: [StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  activatedRoute = inject(ActivatedRoute);

  allstudents: StudentType[] = StudentData;

  filteredStudents: StudentType[] = StudentData;

  constructor() {

    this.activatedRoute.queryParamMap.subscribe(params => {

      const department = params.get('department');

      if (department) {

        this.filteredStudents = this.allstudents.filter(
          student => student.department === department
        );

      }
      else {

        this.filteredStudents = this.allstudents;

      }

    });

  }

}
