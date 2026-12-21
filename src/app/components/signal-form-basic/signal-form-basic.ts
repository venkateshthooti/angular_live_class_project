import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  maxLength,
  minLength,
  pattern,
  required,
  schema,
} from '@angular/forms/signals';
import { CustomerService } from '../../services/customer-service';

@Component({
  imports: [FormField, JsonPipe],
  selector: 'app-signal-form-basic',
  styleUrl: './signal-form-basic.scss',
  templateUrl: './signal-form-basic.html',
})
export class SignalFormBasic {
  customerObj = signal<CustomerModel>({
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  });

  customerForm = form(this.customerObj, (schema) => {
    required(schema.customerName, { message: 'Name is required' });
    minLength(schema.customerName, 3, { message: 'Name should be 3 letters' });

    required(schema.customerCity, { message: 'City is reuired' });

    required(schema.mobileNo, { message: 'mobile no is required' });
    minLength(schema.mobileNo, 10, { message: 'mobile no min length 10' });
    maxLength(schema.mobileNo, 10, { message: 'Mobile number max length 10' });
    pattern(schema.mobileNo,  /^[6-9][0-9]*$/, { message: 'enter number only' });

    required(schema.email,{message:'Email is required'})
    pattern(schema.email,/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{3,}$/,{message:'Enter valid email'})
  });

  http = inject(HttpClient);

  customerList = signal<any[]>([]);
  isUpdateMode: boolean = false;
   custService = inject(CustomerService);

  constructor() {
    this.getCustomer();
    console.log(typeof this.customerObj().mobileNo,"aaaaa");
      debugger;
    this.custService.courseName;
     console.log(this.custService.courseName, ' signal form ssssssssss ');
  }

  onSaveCustomer() {
    const formValue = this.customerForm().value();
    debugger;
    this.http
      .post('https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer', formValue)
      .subscribe({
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

  onUpdateCustomer() {
    const formValue = this.customerForm().value();
    debugger;
    this.http
      .put(' https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', formValue)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            debugger;
            alert('updated successfully');
          } else {
            alert(res.message);
          }
        },
      });
  }

  onEdit(customer: any) {
    this.customerObj.set(customer);
    this.isUpdateMode = true;
  }

  onDelete(id: number) {}
}

class CustomerModel {
  customerId: number;
  customerName: string;
  customerCity: string;
  mobileNo: string;
  email: string;

  constructor() {
    this.customerId = 0;
    this.customerName = '';
    this.customerCity = '';
    this.mobileNo = '';
    this.email = '';
  }
}
