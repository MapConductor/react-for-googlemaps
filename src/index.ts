// The map logic (providers and controllers for 2D and 3D, overlay renderers,
// designs, view state, zoom conversion) is @mapconductor/js-for-googlemaps,
// shared with vue-for-googlemaps. This package adds the React map views and
// the useGoogleMapViewState hook.
export {
  GoogleMapProvider,
  GoogleMapProvider2D,
  GoogleMapViewController,
  GoogleMapViewController2D,
  GoogleMapDesign,
  ZoomAltitudeConverter,
} from '@mapconductor/js-for-googlemaps';
export type {
  GoogleMapDesignType,
  GoogleMapConfig,
  GoogleMapActualMarker2D,
  GoogleMapActualMap2D,
  GoogleMapActualMarker,
  GoogleMapActualMap,
  GoogleMapActualCircle,
  GoogleMapActualPolyline,
  GoogleMapActualPolygon,
  ZoomAltitudeViewportSize,
} from '@mapconductor/js-for-googlemaps';
export { GoogleMapView } from './GoogleMapView.web';
export { GoogleMapView2D } from './GoogleMapView2D.web';
export { GoogleMapViewState, useGoogleMapViewState } from './GoogleMapViewState';
export type { GoogleMapViewStateInterface } from './GoogleMapViewState';
export type { GoogleMapViewProps } from './GoogleMapViewProps';
