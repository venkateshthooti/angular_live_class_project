export class CarBooking {
  customerName: string;
  customerCity: string;
  mobileNo: string;
  email: string;
  bookingId: number;
  carId: number;
  bookingDate: string;
  discount: number;
  totalBillAmount: number;
  constructor() {
    this.customerName = '';
    this.customerCity = '';
    this.mobileNo = '';
    this.email = '';
    this.bookingId = 0;
    this.carId = 0;
    this.bookingDate = '';
    this.discount = 0;
    this.totalBillAmount = 0;
  }
}
interface IBookingListPartialRes {
  bookingId: number;
  bookingDate: string;
  discount: number;
}
export interface IBookingListData extends IBookingListPartialRes {
  totalBillAmount: number;
  customerName: string;
  mobileNo: string;
  brand: string;
  model: string;
  bookingUid: string;
}

export type BookingListRes = {
  message: string;
  result: boolean;
  data: IBookingListData[];
};
