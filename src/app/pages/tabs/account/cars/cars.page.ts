// cars.page.ts
import { Component, OnInit } from '@angular/core';
import { CarService, Car } from '../../../../services/car.service'

@Component({
  selector: 'app-cars',
  templateUrl: './cars.page.html',
  styleUrls: ['./cars.page.scss'],
})
export class CarsPage implements OnInit {
  cars: Car[] = [];

  constructor(private carService: CarService) {}

  ngOnInit() {
    this.loadUserCars();
  }

  loadUserCars() {
    this.carService.getUserCars().subscribe(
      (data: Car[]) => {
        this.cars = data;
      },
      error => {
        console.error('Error fetching cars:', error);
      }
    );
  }
}
