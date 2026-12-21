import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CustomerService } from '../../services/customer-service';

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

  // custService=new CustomerService()
  custService = inject(CustomerService);

  @ViewChild('formInstance') formInstance!: NgForm;

  constructor() {
    this.getCustomer();
    // console.log(this.name);
    debugger;
    this.custService.courseName;
    console.log(this.custService.courseName, ' post api ppppppppppp ');
    debugger;
    this.custService.courseName = 'dot.net';
    const squreResult = this.custService.getSuare(10);
  }
  ngAfterViewInit() {
    console.log(this.name);
    console.log(this.name.errors);
    console.log(this.name.control.errors);
  }

  //  getSuare(num: number) {
  //     debugger
  //     const squareResult = num * num;
  //     return squareResult;
  //   }

  // onSaveCustomer(formValue: NgForm) {
  //   // this.isFormSubmitted = true;
  //   formValue.form.markAllAsTouched();
  //   debugger;
  //   if (!formValue.invalid) {
  //     debugger;
  //     this.http
  //       .post(
  //         'https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer',
  //         this.newCustomerObj,
  //       )
  //       .subscribe({
  //         next: (res: any) => {
  //           debugger;
  //           if (res.result) {
  //             // this.customerList.update(oldArray=>[...oldArray,this.newCustomerObj]);
  //             alert('customer posted successfuly');
  //             this.getCustomer();
  //           } else {
  //             alert(res.message);
  //           }
  //         },
  //         error: (err: HttpErrorResponse) => {
  //           debugger;
  //         },
  //       });
  //   } else {
  //   }
  // }
  onSaveCustomer(formValue: NgForm) {
    // this.isFormSubmitted = true;
    formValue.form.markAllAsTouched();
    debugger;
    if (!formValue.invalid) {
      debugger;
      this.custService.saveCustomer(this.newCustomerObj).subscribe({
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

  // getCustomer() {
  //   this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
  //     next: (res: any) => {
  //       if (res.result) {
  //         this.customerList.set(res.data);
  //       } else {
  //         alert('failed' + res.message);
  //       }
  //     },
  //     error: (err: HttpErrorResponse) => {},
  //   });
  // }

  getCustomer() {
    this.custService.getCustomerList().subscribe({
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
    // this.newCustomerObj = data;  // refering same object
    // this.newCustomerObj = { ...data }; ///shallow copy , it creates new obj with data obj properties
    // const strObj = JSON.stringify(data); //second way
    // const newObj = JSON.parse(strObj);
    // this.newCustomerObj = newObj;

    const deepClone = structuredClone(data); //third way Deep copy or deep cloning
    this.newCustomerObj = deepClone;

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
            this.formInstance.resetForm(this.newCustomerObj);

            this.isUpdateMode = false;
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
