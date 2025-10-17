import { state } from '@angular/animations';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgIf } from "@angular/common";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {

  userForm: FormGroup;
  issubmitted:boolean=false;

  constructor() {
    this.userForm = new FormGroup({
      firstname: new FormControl("",[Validators.required,Validators.minLength(3)]),
      lastname: new FormControl("",[Validators.required,Validators.minLength(4)]),
      username: new FormControl("",[Validators.required,Validators.email]),
      city: new FormControl("",[Validators.required]),
      state: new FormControl("",[Validators.required]),
      zipcode: new FormControl("",[Validators.required,Validators.pattern("^\d{6}(?:[-\s]\d{4})?$")]),
      isAggre: new FormControl(false,[Validators.requiredTrue])
    })
  }
  onSubmit(){
    const isFormValid = this.userForm.valid;
    debugger;
    this.issubmitted = true;
    
          Swal.fire({
          title: 'Success!',
          text: 'Your Form is Submitted With Validation',
          icon: 'success',
          confirmButtonText: 'Cool'
        });
  }
}
