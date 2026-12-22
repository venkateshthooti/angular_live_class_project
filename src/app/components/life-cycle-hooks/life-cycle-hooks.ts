import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-life-cycle-hooks',
  styleUrl: './life-cycle-hooks.scss',
  templateUrl: './life-cycle-hooks.html',
})
export class LifeCycleHooks
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ng on changes'); // it will be beexecuted whenever an input property (@Input) receives a new value from its parent component.
  } 

  ngOnInit(): void {
    console.log('ng on init'); //this method will be executed when this componnet got initialized
  }

  ngDoCheck(): void {
    console.log('ng do check');
  }

  ngAfterContentInit(): void {
    console.log('ng after content initialized'); //any external or child component ui initializon starts
  }

  ngAfterContentChecked(): void {
    console.log('ng after content checked'); //After external or child component ui initialized
  }

  ngAfterViewInit(): void {
    console.log('ng after view initialized'); // this component own ui rendering starts
  }

  ngAfterViewChecked(): void {
    console.log('ng after view initilized');// this component own ui rendering end or completed
  }

  ngOnDestroy(): void {
    console.log('ng on destroy'); //it will be executed when navigate to other componnet from this component
  }
}
