import { Component, ElementRef, Input, OnChanges, ViewChild } from '@angular/core';
import { icon, LatLng, LatLngExpression, LatLngTuple, LeafletMouseEvent, map, Map, marker, Marker, tileLayer } from 'leaflet';
import { GeolocationService } from 'src/app/services/geolocation.service';
import { Order } from 'src/app/shared/model/tagOrder';

@Component({
  selector: 'map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements OnChanges {
  @Input()
  order!:Order;
  @Input()
  readonly = false;

  private readonly MARKER_L = 16;
  private readonly MARKER_ICON = icon({
    iconUrl:'',
    iconSize: [42,42],
    iconAnchor: [21,42],
  });
  private readonly DEFAULT_LATLNG:LatLngTuple = [6.9271, 79.8612];

  @ViewChild('map',{static:true})
  mapRef!:ElementRef;
  map!:Map;
  currentMarker!:Marker;


  constructor(private geolocationService: GeolocationService) { }

  ngOnChanges(): void {
    if(!this.order) return;
    this.initializeMap();


    if(this.readonly && this.useraddressLatLng){
      this.showlocationOnReadonlyMode();
    }
  }
  showlocationOnReadonlyMode(){
    const m = this.map;
    this.setMarker(this.useraddressLatLng);
    m.setView(this.useraddressLatLng, this.MARKER_L);

    m.dragging.disable();
    m.touchZoom.disable();
    m.doubleClickZoom.disable();
    m.scrollWheelZoom.disable();
    m.boxZoom.disable();
    m.keyboard.disable();
    m.off('click');
    m.tap?.disable();
    this.currentMarker.dragging?.disable();
  }

  initializeMap(){
    if(this.map) return;

    this.map = map(this.mapRef.nativeElement, {
      attributionControl:false
    }).setView(this.DEFAULT_LATLNG, 1);


    tileLayer('https://{s}.tile.osm.org/{z}/{x}/{y}.png').addTo(this.map);
    this.map.on('click', (e:LeafletMouseEvent)=> {
      this.setMarker(e.latlng);
    })
  }

  mapSubm(){
    this.geolocationService.getCurrentLocation().subscribe({
      next: (latlng) =>{
        this.map.setView(latlng, this.MARKER_L)
        this.setMarker(latlng)
      }
    })
  }
  setMarker(latlng:LatLngExpression){
    this.useraddressLatLng = latlng as LatLng;
    if(this.currentMarker){
    this.currentMarker.setLatLng(latlng);
    return;
    }
    this.currentMarker = marker(latlng, {
      draggable: true,
      icon:this.MARKER_ICON
    }).addTo(this.map);

    this.currentMarker.on('dragend', () => {
      this.useraddressLatLng = this.currentMarker.getLatLng();
    })
  }
  set useraddressLatLng(latlng:LatLng){
    if(!latlng.lat.toFixed) return;

    latlng.lat = parseFloat(latlng.lat.toFixed(8));
    latlng.lat = parseFloat(latlng.lng.toFixed(8));
    this.order.useraddressLatLng = latlng;
    console.log(this.order.useraddressLatLng);
  }
  get useraddressLatLng(){
    return this.order.useraddressLatLng!;
  }

}

