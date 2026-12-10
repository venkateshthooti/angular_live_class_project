import { Component } from '@angular/core';

import { NgFor, NgIf, NgClass } from '@angular/common';

@Component({
  imports: [NgFor, NgClass],
  selector: 'app-structural-directive-ng-for',
  styleUrl: './structural-directive-ng-for.scss',
  templateUrl: './structural-directive-ng-for.html',
})
export class StructuralDirectiveNgFor {

  cityList: string[] = ["nagpur", "mumbai", "pune", "Thane", "solapur"]

  productList: string[] = ["Mobile", "Laptop", "headphones", "mouse", "keyboard"]

  inputTypetext: string[] = ["checkbox", "text", "radio", "range", "radio", "textarea", "button"]

  studentList: any[] = [

    { studName: "venkatesh", city: "Mancherial", mobile: 8638666762, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { studName: "rakesh", city: "gdr", mobile: 12312214543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { studName: "srinivas", city: "Pune", mobile: 1627863, isActive: true, subjectList: ["phy", "chemisty", "bio"] },
    { studName: "Mallesh", city: "Somagudem", mobile: 966756334543, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { studName: "Karthuik", city: "hyd", mobile: 987786767, isActive: false, subjectList: ["phy", "chemisty", "bio"] },
    { studName: "Pavan", city: "Delhui", mobile: 786866786, isActive: true, subjectList: ["phy", "chemisty", "bio"] },

  ]

  tabList: string[] = ["basic info", "salary details", "skils", "project", "experience"]
  selectedTab: string = 'basic info'

  onNavigateToTab(tabName: string) {
    this.selectedTab = tabName

  }
}
