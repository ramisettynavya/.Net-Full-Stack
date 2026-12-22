
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

import { ApplicationService } from '../../services/application'; 

import { nameValidator } from '../../validators/name.validator';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { minimumAgeValidator } from '../../validators/minimum-age.validator';
import { usernameValidator } from '../../validators/username.validator';

import { Application } from '../../models/application.model';

@Component({
  selector: 'app-job-application',
  imports: [ReactiveFormsModule],
templateUrl: './job-application.html',
  styleUrl: './job-application.css'
})
export class JobApplication {

  applicationForm: FormGroup;

  submitted = false;
  successMessage = '';

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  constructor(
    private fb: FormBuilder,
    private appService: ApplicationService
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])
        ]],

        phoneNumber: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        dateOfBirth: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]

      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.min(1900),
          Validators.max(new Date().getFullYear())
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]

      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [''],

        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      skills: this.fb.array([
        this.createSkill()
      ], { validators: this.duplicateSkillsValidator() }),

      projects: this.fb.array([]),

      accountInformation: this.fb.group({

        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator()
        ]],

        password: ['', [
          Validators.required,
          passwordStrengthValidator()
        ]],

        confirmPassword: ['', Validators.required],

        terms: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator()
      })

    });

    this.setExperienceValidation();

  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['', Validators.required]
    });
  }

  addSkill() {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number) {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  duplicateSkillsValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {

      const skills = control.value as any[];

      const names = skills
        .map(skill => skill.skillName?.trim().toLowerCase())
        .filter(name => name);

      return new Set(names).size !== names.length
        ? { duplicateSkills: true }
        : null;
    };
  }

  createProject(): FormGroup {
    return this.fb.group({

      projectTitle: ['', Validators.required],

      technologiesUsed: ['', Validators.required],

      projectDescription: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],

      githubUrl: ['', Validators.pattern(/^https?:\/\/.+\..+/i)]

    });
  }

  addProject() {
    this.projects.push(this.createProject());
  }

  removeProject(index: number) {
    this.projects.removeAt(index);
  }

  setExperienceValidation() {

    const experienceType = this.professionalInformation.get('experienceType');

    experienceType?.valueChanges.subscribe(value => {

      const years = this.professionalInformation.get('yearsOfExperience');
      const company = this.professionalInformation.get('previousCompany');
      const notice = this.professionalInformation.get('noticePeriod');

      if (value === 'Experienced') {

        years?.setValidators([
          Validators.required,
          Validators.min(1)
        ]);

        company?.setValidators(Validators.required);

        notice?.setValidators(Validators.required);

      } else {

        years?.clearValidators();
        company?.clearValidators();
        notice?.clearValidators();

        years?.setValue('');
        company?.setValue('');
        notice?.setValue('');

      }

      years?.updateValueAndValidity();
      company?.updateValueAndValidity();
      notice?.updateValueAndValidity();

    });

  }

  submitApplication() {

    this.submitted = true;

    if (this.applicationForm.invalid) {

      this.applicationForm.markAllAsTouched();

      return;

    }

    const formValue = this.applicationForm.getRawValue();

    const application: Application = {

      id: 0,

      personalInformation: formValue.personalInformation,

      educationalInformation: formValue.educationalInformation,

      professionalInformation: formValue.professionalInformation,

      skills: formValue.skills,

      projects: formValue.projects

    };

    this.appService.addApplication(application);

    this.successMessage = 'Application submitted successfully!';

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.submitted = false;

  }

  resetForm() {

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.successMessage = '';
    this.submitted = false;

  }

}
