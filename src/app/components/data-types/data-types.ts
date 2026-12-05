import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-data-types',
  styleUrl: './data-types.scss',
  templateUrl: './data-types.html',
})
export class DataTypes {

  // java script data types : string , number , boolean , date , undefined , null , NAN ,symbol , array , obejct, function

  //declaration + initialization ===TS

  courseName: string = "Angular"
  rollNo: number = 121
  productPrice: number = 500.45
  isActive: boolean = true
  currentDate: Date = new Date()

  //Declaration
  studentName: string; //initialized in ccunstructor
  studentCity?: string //Makes variable initialization optional using ? . and initialized in cunstructor

  //double data type  ||  union
  employeeId: number | string | boolean; //We can assign these 3 data types 

  //direct initialization
  cityName = "Hyderabad"

  product: any

  constructor() {
    this.product = "Mobile"
    this.product = {
      name: "laptop"
    }
    this.product = true

    this.studentName = "Venkatesh"
    this.rollNo = 343

    this.employeeId = 124
    this.employeeId = "venkat"
    this.employeeId = true


  }

}
