import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class CustomerService {
  http = inject(HttpClient);

  courseName = 'angular';

  constructor() {}

  getSuare(num: number) {
    debugger
    const squareResult = num * num;
    return squareResult;
  }

  getCustomerList():Observable<any>{
    debugger
  return  this.http.get("https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers")
  }

  saveCustomer(dataObj:any){
    debugger
    return this.http.post("https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer",dataObj)
  }
}
