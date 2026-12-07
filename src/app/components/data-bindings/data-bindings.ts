import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-bindings',
  styleUrl: './data-bindings.scss',
  templateUrl: './data-bindings.html',
})
export class DataBindings {
  isActive:boolean=true

  courseName:string="Angular"

  hintPlaceHolder:string="Enter course name"

  cssclassCircle:string="circle"

  studentName:string="Venkatesh"

  selectCity:string="pune"

  darkBackGroundColor:string="darkBlack"

  numofRows:number=5

  myInputType:string="color"

  onshowAlert(){
    alert("Welcome B-36")
  }
  onChange(){
    console.log(" dd value chnaged");
    
  }
  onMumbaiClick(){
    console.log("Mumbai value selected");
    
  }
  onTextChange(){
    console.log(" text box value changed");
    
  }
  onMouseEnter(){
    console.log("Mouse entered");
    
  }
  onMouseLeave(){
    console.log("Mouse left");
    
  }
  onShowlanguageName(name:string){
    console.log("");
    alert(name)
    
  }
  givePieValue(){
    return 3.14
  }

  getAddition(num1 :number , num2:number){
    return num1+num2

  }


}
