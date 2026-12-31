export { GoogleMapActualCircle, GoogleMapActualMap, GoogleMapActualMap2D, GoogleMapActualMarker, GoogleMapActualMarker2D, GoogleMapActualPolygon, GoogleMapActualPolyline, GoogleMapConfig, GoogleMapDesign, GoogleMapDesignType, GoogleMapProvider, GoogleMapProvider2D, GoogleMapViewController, GoogleMapViewController2D, ZoomAltitudeConverter, ZoomAltitudeViewportSize } from '@mapconductor/js-for-googlemaps';
import * as React from 'react';
import React__default from 'react';
import { MapViewBaseProps, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, GeoRectBounds } from '@mapconductor/js-sdk-core';
import { GoogleMapViewStateInterface } from '@mapconductor/js-for-googlemaps/state';
export { GoogleMapViewState, GoogleMapViewStateInterface } from '@mapconductor/js-for-googlemaps/state';
export { useGoogleMapViewState } from './state.js';

interface GoogleMapViewProps extends MapViewBaseProps<GoogleMapViewStateInterface> {
    mapId?: string;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When the 2D map draws polylines as raster tiles ({@link PolylineTilingOptions.Default} if
     * omitted). Read when the map is created; a later value applies from the next time the
     * polylines are handed to the map. The 3D map draws every polyline itself.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    style?: React__default.CSSProperties;
    version?: string;
    onError?: (error: Error) => void;
    children?: React__default.ReactNode;
    libraries?: string;
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
}

/**
 * Google Maps React component
 */
declare function GoogleMapView({ state, mapStyle, onStyleDiagnostics, mapId, className, style, version, markerTilingOptions, libraries, minZoom, maxZoom, restrictBounds, cameraRestriction, onError, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, children, }: GoogleMapViewProps): React.JSX.Element;

/**
 * Google Maps React component
 */
declare function GoogleMapView2D({ state, mapStyle, onStyleDiagnostics, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, mapId, className, style, version, libraries, markerTilingOptions, polylineTilingOptions, circleTilingOptions, minZoom, maxZoom, restrictBounds, cameraRestriction, onError, children, }: GoogleMapViewProps): React.JSX.Element;

export { GoogleMapView, GoogleMapView2D };
export type { GoogleMapViewProps };
