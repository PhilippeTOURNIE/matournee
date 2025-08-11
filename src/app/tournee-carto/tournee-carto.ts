import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  input,
  Input,
  NgZone,
  output,
} from '@angular/core';
import { Feature, Map, View } from 'ol';
import { defaults as DefaultControls, ScaleLine } from 'ol/control';
import { Coordinate } from 'ol/coordinate';
import { Address } from '../model/address';
// import proj4 from 'proj4';
import { Extent } from 'ol/extent';
import LineString from 'ol/geom/LineString';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import { fromLonLat } from 'ol/proj';
import Projection from 'ol/proj/Projection';
import OSM from 'ol/source/OSM';
import VectorSource from 'ol/source/Vector';
import Stroke from 'ol/style/Stroke';
import Style from 'ol/style/Style';
@Component({
  selector: 'app-tournee-carto',
  imports: [],
  templateUrl: './tournee-carto.html',
  styleUrl: './tournee-carto.css',
})
export class TourneeCarto implements AfterViewInit {
  _adresses: Address[] | undefined;

  @Input()
  set adresses(value: Address[] | undefined) {
    this._adresses = value;
    this.setLine();
  }

  zoom = input<number | undefined>();
  view: View | undefined;
  projection: Projection | undefined;
  extent: Extent = [-20026376.39, -20048966.1, 20026376.39, 20048966.1];
  Map: Map | undefined;
  mapReady = output<Map>();

  sourceAdresses = new VectorSource();
  layerAdresses = new VectorLayer({
    source: this.sourceAdresses,
  });

  constructor(
    private zone: NgZone,
    private cd: ChangeDetectorRef,
  ) {}

  ngAfterViewInit(): void {
    if (!this.Map) {
      this.zone.runOutsideAngular(() => this.initMap());
    }
    setTimeout(() => this.mapReady.emit(this.Map!));
  }

  // Ajoute un parcours
  addLineString(wayPoint: any): Feature {
    let wkts: Array<string> = wayPoint.split(';');
    let n: number = wkts.length;
    let positions = [];

    for (let i = 0; i < n; i++) {
      const items = wkts[i].split(',');
      positions.push(fromLonLat([parseFloat(items[0]), parseFloat(items[1])]));
    }

    let feature = new Feature({
      geometry: new LineString(positions),
    });

    feature.setStyle(
      new Style({
        stroke: new Stroke({
          width: 4,
          //color: colors
        }),
      }),
    );

    return feature;
  }

  setLine() {
    this.sourceAdresses.clear();

    let ads = this._adresses as Address[];
    let coordinates: string = '';
    for (let index = 0; index < ads.length; index++) {
      const adresse = ads[index];
      coordinates = coordinates + adresse.long + ',' + adresse.lat;
      if (index < ads.length - 1) {
        coordinates = coordinates + ';';
      }
      //let wkt="0,44;1.11,44;1.25,43.12"
      let f = this.addLineString(coordinates);
      this.sourceAdresses.addFeature(f);
    }
  }

  private initMap(): void {
    // proj4.defs("EPSG:3857","+proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +wktext  +no_defs");
    // register(proj4)
    // this.projection = GetProjection('EPSG:3857');
    // this.projection.setExtent(this.extent);

    let c: Coordinate = fromLonLat([0, 44.12]);

    this.view = new View({
      center: c,
      zoom: this.zoom(),
      // projection: this.projection,
    });
    this.Map = new Map({
      layers: [
        new TileLayer({
          source: new OSM({}),
        }),
        this.layerAdresses,
      ],
      target: 'map',
      view: this.view,
      controls: DefaultControls().extend([new ScaleLine({})]),
    });
  }
}
