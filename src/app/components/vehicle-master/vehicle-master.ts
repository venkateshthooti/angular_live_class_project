import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-vehicle-master',
  styleUrl: './vehicle-master.scss',
  templateUrl: './vehicle-master.html',
})
export class VehicleMaster {

  http=inject(HttpClient)

  newCarObj: any = {
    carId: 0,
    brand: '',
    model: '',
    year: 0,
    color: '',
    dailyRate: 0,
    carImage: '',
    regNo: '',
  };

  vehicleList=signal<any[]>([])

  constructor(){
    this.loadVehicles()
  }

  onSaveCar(){
    debugger
    this.http.post("https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCar",this.newCarObj).subscribe({
      next:(res:any)=>{
        debugger
        if(res.result){
          alert("Vehicle posted successfully")
           this.loadVehicles()
        }else{
          alert(res.message)
        }
      },
      error:(err:HttpErrorResponse)=>{

      }
    })
  }

  loadVehicles(){

    this.http.get("https://api.freeprojectapi.com/api/CarRentalApp/GetCars").subscribe({
      next:(res:any)=>{
        this.vehicleList.set(res.data)
      }
    })

  }


}
