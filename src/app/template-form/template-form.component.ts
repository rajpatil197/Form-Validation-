import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule, JsonPipe, NgIf } from "@angular/common";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-form.component.html',
  styleUrl: './template-form.component.css'
})
export class TemplateFormComponent {

  issubmitted:boolean=false;

  userobj:any ={
    firstname:'',
    lastname:'',
    username:'',
    city:'',
    state:'',
    zipcode:'',
    isAggre:false
  }

  onSubmit(form:NgForm){
    debugger;
    const isFormsValid = form.form.valid;
    this.issubmitted = true;

      Swal.fire({
      title: 'Success!',
      text: 'Your Form is Submitted With Validation',
      icon: 'success',
      confirmButtonText: 'Cool'
    });
  }
}
