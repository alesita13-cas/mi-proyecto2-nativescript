import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

@Directive({
  selector: '[minimoTresCaracteres]',
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: MinimoTresCaracteresDirective,
    multi: true
  }]
})
export class MinimoTresCaracteresDirective implements Validator {

  validate(control: AbstractControl): { [key: string]: any } | null {
    if (control.value && control.value.length < 3) {
      return { minimoTresCaracteres: true };
    }
    return null;
  }
}