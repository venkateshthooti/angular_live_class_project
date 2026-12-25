import { Component, inject, OnInit, signal } from '@angular/core';
import { CarService } from '../../services/car-service';
import { FormsModule } from '@angular/forms';
import { BookignListResponse, CarBooking } from '../../models/car-booking.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [FormsModule],
  selector: 'app-booking',
  styleUrl: './booking.scss',
  templateUrl: './booking.html',
})
export class Booking implements OnInit {
  carService = inject(CarService);

  carList = signal<any[]>([]);

  carBookingFormObj: CarBooking = new CarBooking();
  carBookingsList = signal<BookignListResponse[]>([]);

  constructor() {}

  ngOnInit(): void {
    this.getCars();
    this.onGetAllBookings()
  }

  getCars() {
    this.carService.getCars().subscribe({
      next: (res: any) => {
        debugger;
        if (res.result) {
          this.carList.set(res.data);
        } else {
          alert(res.message);
        }
      },
    });
  }

  onPostBooking() {
    debugger;
    this.carService.createBooking(this.carBookingFormObj).subscribe({
      next: (res: any) => {
        debugger;
        if (res.result) {
          alert('Booking Created successfully');
          this.onGetAllBookings()
        } else {
          alert(res.message);
        }
      },
      error: (err: HttpErrorResponse) => {
        alert(err.error);
      },
    });
  }

  onGetAllBookings() {
    debugger
    this.carService.getAllBookingList().subscribe({
      next: (res: any) => {
        if (res.result) {
          debugger
          this.carBookingsList.set(res.data);
        } else {
          alert(res.message);
        }
      },
      error: (err: HttpErrorResponse) => {
        alert(err.error);
      },
    });
  }
  
}
