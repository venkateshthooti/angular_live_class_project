import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-post-api',
  styleUrl: './post-api.scss',
  templateUrl: './post-api.html',
})
export class PostApi {
  newCustomerObj: any = {
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  };

  // customerList:any[]=[]
  customerList = signal<any[]>([]);

  http = inject(HttpClient);

  isUpdateMode: boolean = false;

  @ViewChild('name') name!: NgModel;

  isFormSubmitted = false;

  constructor() {
    this.getCustomer();
    // console.log(this.name);
  }
  ngAfterViewInit() {
    console.log(this.name);
    console.log(this.name.errors);
    console.log(this.name.control.errors);
  }

  onSaveCustomer(formValue: NgForm) {
    // this.isFormSubmitted = true;
    formValue.form.markAllAsTouched();
    debugger;
    if (!formValue.invalid) {
      debugger;
      this.http
        .post(
          'https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer',
          this.newCustomerObj,
        )
        .subscribe({
          next: (res: any) => {
            debugger;
            if (res.result) {
              // this.customerList.update(oldArray=>[...oldArray,this.newCustomerObj]);
              alert('customer posted successfuly');
              this.getCustomer();
            } else {
              alert(res.message);
            }
          },
          error: (err: HttpErrorResponse) => {
            debugger;
          },
        });
    } else {
    }
  }

  getCustomer() {
    this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        if (res.result) {
          this.customerList.set(res.data);
        } else {
          alert('failed' + res.message);
        }
      },
      error: (err: HttpErrorResponse) => {},
    });
  }

  onEdit(data: any) {
    debugger;
    // this.newCustomerObj = data;
    this.newCustomerObj = { ...data }; ///shallow copy , it creates new obj with data obj properties
    this.isUpdateMode = true;
  }

  onUpdateCustomer() {
    this.http
      .put('https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', this.newCustomerObj)
      .subscribe({
        next: (res: any) => {
          debugger;
          if (res.result) {
            alert('customer Updated successfuly');
            this.getCustomer();

            this.newCustomerObj = {
              customerId: 0,
              customerName: '',
              customerCity: '',
              mobileNo: '',
              email: '',
            };
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {
          debugger;
        },
      });
  }

  onReset() {
    this.newCustomerObj = {
      customerId: 0,
      customerName: '',
      customerCity: '',
      mobileNo: '',
      email: '',
    };
  }

  onDelete(id: number) {
    debugger;
    const isDelete = confirm('Are you sure , you want to delete');
    if (isDelete) {
      debugger;
      this.http
        .delete('https://api.freeprojectapi.com/api/CarRentalApp/DeletCustomerById?id=' + id)
        .subscribe({
          next: (res: any) => {
            if (res.result) {
              alert('Deleted successfully');
              this.getCustomer();
            } else {
              alert(res.message);
            }
          },
          error: (err: HttpErrorResponse) => {},
        });
    }
  }
}
