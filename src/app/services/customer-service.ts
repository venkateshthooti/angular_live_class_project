import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class CustomerService {
  http = inject(HttpClient);

  courseName = 'angular';
  inputNum:number=0

  constructor() {}

  getSuare(num: number) { // this is PURE function because we call this function multiple
  //  times by passing 5 it will give same  result 
     debugger
    const squareResult = num * num;
    return squareResult;
  }
   getSuare2(num: number) { 
    // this is not PURE function why because we call this function multiple 
    // times by passing 5  it won't give us same result 
    //why because inputNum is global variable so its value might be changed
     debugger
    const squareResult = num * this.inputNum;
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
