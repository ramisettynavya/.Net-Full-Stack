
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nameValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const value = control.value;

    if (!value) {
      return null;
    }

    const namePattern = /^[A-Za-z ]+$/;

    if (!namePattern.test(value) || value.trim().length === 0) {
      return { nameInvalid: true };
    }

    return null;
  };

}
