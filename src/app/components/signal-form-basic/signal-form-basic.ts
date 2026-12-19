import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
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

  customerForm = form(this.customerObj);

  http = inject(HttpClient);

  customerList = signal<any[]>([]);
  isUpdateMode: boolean = false;

  constructor() {
    this.getCustomer();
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
    debugger
    this.http
      .put(' https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', formValue)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            debugger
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
