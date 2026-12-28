export class ZoomCarLogin {
  userId: number;
  name: string;
  userRole: string;
  emailId: string;
  mobileNo: string;
  password: string;
  createdOn: string;

  constructor() {
    this.userId = 0;
    this.userRole = 'gh';
    this.name = 'dfgh';
    this.emailId = '';
    this.mobileNo = 'df';
    this.password = '';
    this.createdOn = '2026-12-28T13:15:22.772Z';
  }
}
export interface LogiResponse extends LoginResponseData {
  message: string;
  result: boolean;
  data: LoginResponseData;
}

interface LoginResponseData {
  userId: number;
  name: string;
  userRole: string;
  emailId: string;
  mobileNo: string;
  password: string;
  createdOn: string;
}
