import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BookignListResponse, CarBooking } from '../models/car-booking.model';
import { Observable } from 'rxjs';

@Service()
export class CarService {
  http = inject(HttpClient);

  getCars() {
    return this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCars');
  }

  createBooking(carFormObj: CarBooking): Observable<any> {
    return this.http.post(
      'https://api.freeprojectapi.com/api/CarRentalApp/CreateNewBooking',
      carFormObj,
    );
  }

  getAllBookingList(): Observable<BookignListResponse> {
    return this.http.get<BookignListResponse>(
      'https://api.freeprojectapi.com/api/CarRentalApp/geAllBookings',
    );
  }
}
