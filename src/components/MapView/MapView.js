import React, { forwardRef, useState, useEffect, Component } from 'react';
import NativeMapView, { Marker as NativeMarker, Polyline as NativePolyline } from 'react-native-maps';
import MockMapView from './MapView.web';

// Error boundary to catch native module mounting failures (e.g. "AirMapView not found")
class MapErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("MapView native mount failed, falling back to mock map:", error);
    if (this.props.onError) {
      this.props.onError();
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const MapView = forwardRef((props, ref) => {
  const [useFallback, setUseFallback] = useState(false);
  const [tilesLoaded, setTilesLoaded] = useState(false);

  // Safety fallback if native map mounts successfully but tiles fail to load (e.g. missing API keys/credentials on Android)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!tilesLoaded) {
        console.warn("MapView tiles failed to load within 3.5s. Falling back to custom mock map.");
        setUseFallback(true);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [tilesLoaded]);

  const handleMapReady = () => {
    if (props.onMapReady) {
      props.onMapReady();
    }
  };

  const handleMapLoaded = () => {
    setTilesLoaded(true);
    if (props.onMapLoaded) {
      props.onMapLoaded();
    }
  };

  if (useFallback) {
    return <MockMapView ref={ref} {...props} />;
  }

  return (
    <MapErrorBoundary 
      fallback={<MockMapView ref={ref} {...props} />}
      onError={() => setUseFallback(true)}
    >
      <NativeMapView
        ref={ref}
        {...props}
        onMapReady={handleMapReady}
        onMapLoaded={handleMapLoaded}
      />
    </MapErrorBoundary>
  );
});

MapView.displayName = 'MapView';

export const Marker = (props) => {
  // Marker acts as a data wrapper for the mock map, and renders natively for native maps
  return <NativeMarker {...props} />;
};

export const Polyline = (props) => {
  // Polyline acts as a data wrapper for the mock map, and renders natively for native maps
  return <NativePolyline {...props} />;
};

export default MapView;
