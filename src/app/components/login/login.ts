import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LogiResponse, ZoomCarLogin } from '../../models/common.model';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  router = inject(Router);
  http = inject(HttpClient);
  loginObj: ZoomCarLogin = new ZoomCarLogin();

  onLogin() {
    debugger;
    this.http
      .post<LogiResponse>('https://freeapi.gerasim.in/api/ZoomCar/Login', this.loginObj)
      .subscribe({
        next: (res: LogiResponse) => {
          debugger;
          if (res.result) {
            const loginResData = JSON.stringify(res.data);
            localStorage.setItem('loginUserData', loginResData);

            alert('Login successfull');
            debugger;
            this.router.navigateByUrl('/layout/dashboard');
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
  }
}

// "emailId": "chetan@gmail.com",
//       "mobileNo": "1122334455",
//       "password": "admin",
