import {
  useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  MapCameraPosition as MapCameraPositionNS,
  createRandomId,
} from '@mapconductor/js-sdk-core';
import {
  GoogleMapDesign,
  GoogleMapViewState,
  type GoogleMapViewStateInterface,
  type GoogleMapViewStateParams,
} from '@mapconductor/js-for-googlemaps/state';

// The view state itself lives in @mapconductor/js-for-googlemaps, shared with
// vue-for-googlemaps. Only the React hook stays here.
export { GoogleMapViewState };
export type { GoogleMapViewStateInterface, GoogleMapViewStateParams };

export function useGoogleMapViewState({
  id = createRandomId(),
  apiKey = '',
  mapId = undefined,
  mapDesignType = GoogleMapDesign.Normal,
  cameraPosition = MapCameraPositionNS.Default,
}: GoogleMapViewStateParams = {}): GoogleMapViewState {
  const [state] = useState(() => new GoogleMapViewState({
    id,
    apiKey,
    mapId,
    mapDesignType,
    cameraPosition,
  }));
  useObservedMapViewState(state);
  return state;
}
