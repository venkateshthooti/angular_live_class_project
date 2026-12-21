import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { required } from '@angular/forms/signals';
import { CustomerService } from '../../services/customer-service';
import { ChildReactiveBasic } from '../child-reactive-basic/child-reactive-basic';

@Component({
  imports: [ReactiveFormsModule, JsonPipe,ChildReactiveBasic],
  selector: 'app-reactive-basic',
  styleUrl: './reactive-basic.scss',
  templateUrl: './reactive-basic.html',
  providers: [CustomerService],
})
export class ReactiveBasic {
  customerForm: FormGroup = new FormGroup({
    customerId: new FormControl(0),
    customerName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    customerCity: new FormControl('', [Validators.required]),
    mobileNo: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(10),
      Validators.pattern('^[6-9]\\d{9}$'),
    ]),
    email: new FormControl('', [
      Validators.pattern('^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{3,}$'),
    ]),
  });

  //second way to create form group
  fb = inject(FormBuilder); /// it is service
  // customerForm!: FormGroup;
  //    " ! "  It tells TypeScript:
  // "Don't worry about initialization. I guarantee that I will assign a value to this property before using it."

  http = inject(HttpClient);

  customerList = signal<any[]>([]);

  custService = inject(CustomerService);

  constructor() {
    this.getCustomer();

    // this.customerForm = this.fb.group({
    //   customerId: [0],
    //   customerName: ['',[Validators.required]],
    //   customerCity: [''],
    //   mobileNo: [''],
    //   email: [''],
    // });

    console.log('constructor  : ', this.customerForm);
    this.custService.courseName = 'java';
    console.log(this.custService.courseName, ' reactive basic rrrrrrrrrr');
    debugger;
    const squreResult = this.custService.getSuare(20);
  }
  // getSuare(num: number) {
  //   debugger
  //   const squareResult = num * num;
  //   return squareResult;
  // }

  // onSaveCustomer() {
  //   console.log('on submit : ', this.customerForm);
  //   this.customerForm.markAllAsTouched();
  //   const formValue = this.customerForm.value;
  //   debugger;
  //   if (!this.customerForm.invalid) {
  //     this.http
  //       .post('https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer', formValue)
  //       .subscribe({
  //         next: (res: any) => {
  //           if (res.result) {
  //             debugger;
  //             alert('Customer created');
  //             this.getCustomer();
  //           } else {
  //             alert(res.message);
  //           }
  //         },
  //         error: (err: HttpErrorResponse) => {},
  //       });
  //   }
  // }
  onSaveCustomer() {
    console.log('on submit : ', this.customerForm);
    this.customerForm.markAllAsTouched();
    const formValue = this.customerForm.value;
    debugger;
    if (!this.customerForm.invalid) {
      this.custService.saveCustomer(formValue).subscribe({
        next: (res: any) => {
          if (res.result) {
            debugger;
            alert('Customer created');
            this.getCustomer();
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
    }
  }

  getCustomer() {
    this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        if (res.result) {
          this.customerList.set(res.data);
        } else {
          alert(res.message);
        }
      },
      error: (res: HttpErrorResponse) => {},
    });
  }

  onEdit(customer: any) {
    // this.customerForm = new FormGroup({      ///First way to assign objecct to FormGroup
    //   customerId: new FormControl(0),
    //   customerName: new FormControl(customer.customerName),
    //   customerCity: new FormControl(customer.customerCity),
    //   mobileNo: new FormControl(customer.mobileNo),
    //   email: new FormControl(customer.email),
    // });

    this.customerForm.setValue(customer); //  Second way to assign object to FormGroup
  }

  onDelete(id: number) {}
}
