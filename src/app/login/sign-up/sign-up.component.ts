import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from '../../../app/services/register.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent implements OnInit {

  form!: FormGroup;
  type = false;

  constructor(private registerService: RegisterService) { 
    this.initForm();
  }

  ngOnInit() {}

  initForm() {
    this.form = new FormGroup({
      nom: new FormControl(null, {validators: [Validators.required]}),
      prenom: new FormControl(null, {validators: [Validators.required]}),
      email: new FormControl(null, {validators: [Validators.required, Validators.email]}),
      number: new FormControl(null, {validators: [Validators.required, Validators.pattern('^(2|9|5)\\d{7}$')]}),
      password: new FormControl(null, {validators: [Validators.required, Validators.minLength(8)]})
    });
  }

  changeType() {
    this.type = !this.type;
  }

  onSubmit() {
    if(!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    const user = this.form.value;
    this.registerService.registerUser(user).subscribe((response) => {
      console.log(response);
      // Handle successful registration response
    }, (error) => {
      console.error(error);
      // Handle registration error
    });
  }

}