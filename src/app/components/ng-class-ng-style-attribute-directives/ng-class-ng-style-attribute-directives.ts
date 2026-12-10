import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgClass, FormsModule, NgStyle],
  selector: 'app-ng-class-ng-style-attribute-directives',
  styleUrl: './ng-class-ng-style-attribute-directives.scss',
  templateUrl: './ng-class-ng-style-attribute-directives.html',
})
export class NgClassNgStyleAttributeDirectives {

  divClassNamme: string = "bg-sucess"
  isStudentActive: boolean = true
  div2BgColor: string = ''
  div1BgColor: string = ''


  input1:string=''
  input2:string=''

  studentList: any[] = [

    { statusColor: 'red', studName: "venkatesh", city: "Mancherial", mobile: 8638666762, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'orange', studName: "rakesh", city: "gdr", mobile: 12312214543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'red', studName: "srinivas", city: "Pune", mobile: 1627863, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'green', studName: "Mallesh", city: "Somagudem", mobile: 966756334543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'blue', studName: "Karthuik", city: "hyd", mobile: 987786767, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'yellow', studName: "Pavan", city: "Delhui", mobile: 786866786, isActive: true, subjectList: ["phy", "chemisty", "bio"] },

  ]
  userStyle = {
    color: 'gray',
    'font-style': '25px',
    'font-weight': '700'
  }

  onChangeDivBGColor(value: string) {
    this.divClassNamme = value

  }
}
