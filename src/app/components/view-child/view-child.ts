import { Component, ElementRef, ViewChild, viewChild, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserPage } from '../user-page/user-page';

@Component({
  imports: [FormsModule, UserPage],
  selector: 'app-view-child',
  styleUrl: './view-child.scss',
  templateUrl: './view-child.html',
})
export class ViewChildComponent {
  inputTextBoxValueWithOutViewChild = ''; /// We can take input value in angular using [(ngModel)] two way data binding
  @ViewChild('txtInput') txtInputTag!: ElementRef<HTMLInputElement>; ///accessing dom element using ViewChild decorator
  @ViewChild('txtInput2') txtInput2tag!: ElementRef<HTMLInputElement>;

  @ViewChild(UserPage) userPageData!: UserPage;

  constructor() {}

  readInputValue() {
    // (document.getElementById('txtValue') as HTMLInputElement | null)?.value
    // const inputTxt1 = document.getElementById('txtValue') as any

    const inputTxt1 = document.getElementById('txtValue') as HTMLInputElement; //accessing dom element using javascript dom methods
    console.log(inputTxt1);
    console.log(inputTxt1.value);

    if (this.txtInputTag) {
      const inputTextBoxValueWithViewChild = this.txtInputTag.nativeElement.value; //nativeElement is original html element

      alert(inputTextBoxValueWithViewChild);

      console.log('Element reference :', this.txtInputTag);
      console.log('Original HTMl element : ', this.txtInputTag.nativeElement);

      console.log(
        '------View child (property decorator) value : ',
        this.txtInputTag.nativeElement.value,
      );
      console.log(inputTextBoxValueWithViewChild);
    }
  }
  onCopyPate() {
    if (this.txtInputTag) {
      const firstInputValue = this.txtInputTag.nativeElement.value;
      this.txtInput2tag.nativeElement.value = firstInputValue;
    }
  }

  readChildComponent() {
    debugger
    if (this.userPageData) {
      const studList1=this.userPageData.studentList
      console.log(studList1);
      
      const studList =JSON.stringify( this.userPageData.studentList )
      console.log(studList);
      alert(studList);
    }
  }
}
