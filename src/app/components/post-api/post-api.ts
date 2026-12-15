import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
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

  constructor(){
    this.getCustomer()
  }

  onSaveCustomer() {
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
            this.getCustomer()
            // this.customerList.update(oldArray=>[...oldArray,this.newCustomerObj]);
            alert('customer posted successfuly');
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {
          debugger;
        },
      });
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
}
