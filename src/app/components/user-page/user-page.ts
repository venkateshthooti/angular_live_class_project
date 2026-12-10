import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [NgStyle, NgClass,],
  selector: 'app-user-page',
  styleUrl: './user-page.scss',
  templateUrl: './user-page.html',
})
export class UserPage {

  studentList: any[] = [

    { statusColor: 'red', studName: "venkatesh", city: "Mancherial", mobile: 8638666762, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'orange', studName: "rakesh", city: "gdr", mobile: 12312214543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'red', studName: "srinivas", city: "Pune", mobile: 1627863, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'green', studName: "Mallesh", city: "Somagudem", mobile: 966756334543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'blue', studName: "Karthuik", city: "hyd", mobile: 987786767, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { statusColor: 'yellow', studName: "Pavan", city: "Delhui", mobile: 786866786, isActive: true, subjectList: ["phy", "chemisty", "bio"] },

  ]



  isSidePanelVisible: boolean = false

  onAddForm() {
     this.isSidePanelVisible=true
  }

  onRemoveForm() {
   this.isSidePanelVisible=false
  }



}
