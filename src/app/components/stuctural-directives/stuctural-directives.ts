import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgIf, FormsModule],
  selector: 'app-stuctural-directives',
  styleUrl: './stuctural-directives.scss',
  templateUrl: './stuctural-directives.html',
})
export class StucturalDirectives {

  isVisible: boolean = true
  isDiv2Visible: string = "visible"

  num1: number = 0
  num2: number = 0

  selectedCast: string = ""

  isChecked = false

  offerCode: string = ""

  enteredValue:number=0
  
  onShow() {
    this.isVisible = true
  }
  onHide() {
    this.isVisible = false
  }
  onToggleShowDiv2() {
    // if(this.isDiv2Visible=="visible"){
    //   this.isDiv2Visible="hide"
    // }else{
    //   this.isDiv2Visible="visible"
    // }
    this.isDiv2Visible = this.isDiv2Visible == "visible" ? "hide" : "visible"

  }

}
