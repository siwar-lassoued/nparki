import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  templateUrl: './map.page.html',
  styleUrls: ['./map.page.scss'],
})
export class MapPage implements OnInit {
  private map!: L.Map;

  constructor() {}

  ngOnInit() {
    this.loadMap();
  }
ionViewDidEnter()
{
  this.map = L.map('mapId').setView([36.7865, 10.1840], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(this.map);
}
  private loadMap() {
    
  }
}

