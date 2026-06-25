import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Svg, { Polyline as SvgPolyline } from 'react-native-svg';

// Map background image
import mapBackground from '../../../assets/images/map_background.png';

const MapView = forwardRef(({ style, initialRegion, children }, ref) => {
  // Try to find the driver marker coordinate to center on it initially
  const [region, setRegion] = useState(() => {
    let initialLat = 6.9026;
    let initialLng = 79.8502;
    
    React.Children.forEach(children, child => {
      if (child && child.props && child.props.coordinate) {
        const isDriver = child.props.children && child.props.children.props && child.props.children.props.type === 'driver';
        if (isDriver) {
          initialLat = child.props.coordinate.latitude;
          initialLng = child.props.coordinate.longitude;
        }
      }
    });

    return {
      latitude: initialRegion?.latitude || initialLat,
      longitude: initialRegion?.longitude || initialLng,
      latitudeDelta: initialRegion?.latitudeDelta || 0.08,
      longitudeDelta: initialRegion?.longitudeDelta || 0.08,
    };
  });

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const handleLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setDimensions({ width, height });
  };

  useImperativeHandle(ref, () => ({
    animateToRegion: (newRegion, duration) => {
      setRegion(newRegion);
    },
    fitToCoordinates: (coordinates, options) => {
      // Mock fitToCoordinates
    }
  }));

  // Coordinate converter helper mapping lat/lng to container pixel coordinates
  const getXY = (lat, lng) => {
    const latMax = region.latitude + region.latitudeDelta / 2;
    const lngMin = region.longitude - region.longitudeDelta / 2;

    const pctX = region.longitudeDelta > 0 ? (lng - lngMin) / region.longitudeDelta : 0.5;
    const pctY = region.latitudeDelta > 0 ? (latMax - lat) / region.latitudeDelta : 0.5;

    // Use absolute layout dimensions if available, otherwise fallback to standard values
    const width = dimensions.width || 375;
    const height = dimensions.height || 667;

    const x = pctX * width;
    const y = pctY * height;

    return { x, y };
  };

  // Filter children into Markers and Polylines safely without relying on production-obfuscated names
  const markers = [];
  const polylines = [];

  React.Children.forEach(children, child => {
    if (!child) return;
    if (child.props && child.props.coordinate) {
      markers.push(child);
    } else if (child.props && child.props.coordinates) {
      polylines.push(child);
    } else {
      markers.push(child);
    }
  });

  const hasLayout = dimensions.width > 0 && dimensions.height > 0;

  return (
    <View style={[styles.container, style]} onLayout={handleLayout}>
      {/* Map Background */}
      <Image source={mapBackground} style={StyleSheet.absoluteFillObject} resizeMode="cover" />

      {hasLayout && (
        <>
          {/* Render SVG Polylines on 1:1 pixel coordinates */}
          <Svg style={StyleSheet.absoluteFillObject}>
            {polylines.map((polyline, index) => {
              const { coordinates, strokeColor, strokeWidth, lineDashPattern } = polyline.props;
              if (!coordinates || coordinates.length === 0) return null;
              
              const points = coordinates
                .map(c => {
                  const { x, y } = getXY(c.latitude, c.longitude);
                  return `${x},${y}`;
                })
                .join(' ');

              // Stroke width can be rendered directly since Svg uses 1:1 pixel coordinates now
              const finalStrokeWidth = strokeWidth || 4;

              return (
                <SvgPolyline
                  key={index}
                  points={points}
                  fill="none"
                  stroke={strokeColor || '#F97316'}
                  strokeWidth={finalStrokeWidth}
                  strokeDasharray={lineDashPattern ? lineDashPattern.join(',') : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </Svg>

          {/* Render Markers with 1:1 pixel absolute positioning */}
          {markers.map((marker, index) => {
            const { coordinate, rotation, children: markerChildren } = marker.props;
            if (!coordinate) return null;

            const { x, y } = getXY(coordinate.latitude, coordinate.longitude);

            return (
              <View
                key={index}
                style={[
                  styles.markerWrapper,
                  {
                    left: x,
                    top: y,
                    transform: [
                      { translateX: -22 },
                      { translateY: -22 },
                      { rotate: rotation ? `${rotation}deg` : '0deg' }
                    ]
                  }
                ]}
              >
                {markerChildren}
              </View>
            );
          })}
        </>
      )}
    </View>
  );
});

MapView.displayName = 'MapView';

export const Marker = ({ coordinate, rotation, children }) => {
  return null;
};
Marker.displayName = 'Marker';

export const Polyline = ({ coordinates, strokeColor, strokeWidth, lineDashPattern }) => {
  return null;
};
Polyline.displayName = 'Polyline';

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  markerWrapper: {
    position: 'absolute',
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  }
});

export default MapView;
