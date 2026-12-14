import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal-basic',
  styleUrl: './signal-basic.scss',
  templateUrl: './signal-basic.html',
})
export class SignalBasic {

  courseName:string="Angular"

  studentName=signal("Venkatesh")
  productName=signal<string>("Mobile")

  constructor(){
    // setTimeout(() => {
    //   this.courseName="dot net"
    // }, 4000);

     setTimeout(() => {
      this.studentName.set("Rama krishna")
    }, 4000);

  }

  changeCourse(name:string){
    this.courseName=name
  }

  chnageStudentName(name:string){
    this.studentName.set(name)
  }

}
