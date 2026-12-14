import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal, } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-get-api',
  styleUrl: './get-api.scss',
  templateUrl: './get-api.html',
})
export class GetApi {

  http = inject(HttpClient)

  userList: any[] = []
  userData = signal<any[]>([])

  allPhotos = signal<any[]>([])
  cityList = signal<any[]>([])

  constructor(private httpClient: HttpClient) {

  }

  getAllUsers() {
    debugger;

    this.http.get("https://jsonplaceholder.typicode.com/users").subscribe({
      next: (res: any) => {
        debugger;
        // this.userList=res
        this.userData.set(res)

        console.log(res);
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
      }
    });
  }

  getAllPhotos() {
    debugger
    this.http.get("https://jsonplaceholder.typicode.com/photos").subscribe({
      next: (result: any) => {
        debugger
        console.log(result);
        this.allPhotos.set(result)
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
      }

    })
  }
  getAllCity() {
    debugger
    this.http.get("https://freeapi.gerasim.in/api/FlightBooking/GetAllCity").subscribe({
      next: (result: any) => {
        debugger
        this.cityList.set(result.data)

      },
      error: (err: HttpErrorResponse) => {

      }
    })
  }



}
