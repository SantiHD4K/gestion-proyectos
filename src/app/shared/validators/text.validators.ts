import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const noSoloEspacios = (): ValidatorFn => (control: AbstractControl): ValidationErrors | null => {
  const v = (control.value ?? '') as string;
  return v.trim().length === 0 ? { noSoloEspacios: true } : null;
};
