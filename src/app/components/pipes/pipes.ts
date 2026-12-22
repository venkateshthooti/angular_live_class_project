import {
  DatePipe,
  DecimalPipe,
  JsonPipe,
  LowerCasePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [UpperCasePipe, LowerCasePipe, TitleCasePipe, JsonPipe, SlicePipe, DatePipe,DecimalPipe],
  selector: 'app-pipes',
  styleUrl: './pipes.scss',
  templateUrl: './pipes.html',
})
export class Pipes {
  firstName = 'Venkatesh';
  course = 'ANGULAR';

  fullName = 'venkatesh thooti surya';

  cityList = ['pune', 'delhi', 'hyd', 'banglore', 'mumbai', 'nagpur'];

  productprice=3400.45876
  price='25.6789654'
  newPrice="12.9996"

  currentDate = new Date();

  studentObj={
    name:'venkat',
    city:'mncl',
    email:'venkat@gamil.com'
  }

  constructor() {
    const upperCase = this.firstName.toUpperCase();
    console.log(upperCase, ' uuuuuuuuuu');

    const newArr = this.cityList.slice(1, 4);
    console.log(newArr, ' aaaaaaaaaa');
  }
}
