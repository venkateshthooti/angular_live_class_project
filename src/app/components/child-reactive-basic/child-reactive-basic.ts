import { Component, inject } from '@angular/core';
import { CustomerService } from '../../services/customer-service';

@Component({
  imports: [],
  selector: 'app-child-reactive-basic',
  styleUrl: './child-reactive-basic.scss',
  templateUrl: './child-reactive-basic.html',
})
export class ChildReactiveBasic {

   custService = inject(CustomerService);
  constructor(){
    debugger
    this.custService.courseName
     console.log(this.custService.courseName, ' ChildReactiveBasic ccccc ');
  }
}
