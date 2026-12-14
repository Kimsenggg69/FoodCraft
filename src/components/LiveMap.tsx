import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Coordinates, DriverInfo, Restaurant } from '../types';
import { Navigation, Bike, Store, Home, LocateFixed, Compass } from 'lucide-react';

interface LiveMapProps {
  restaurant: Restaurant;
  customerLocation: Coordinates;
  driver?: DriverInfo;
  routeWaypoints: Coordinates[];
  currentWaypointIndex: number;
  status: string;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  restaurant,
  customerLocation,
  driver,
  routeWaypoints,
  currentWaypointIndex,
  status,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const driverMarkerRef = useRef<L.Marker | null>(null);
  const traveledPolylineRef = useRef<L.Polyline | null>(null);
  const remainingPolylineRef = useRef<L.Polyline | null>(null);

  const isDelivered = status === 'delivered';

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [restaurant.coordinates.lat, restaurant.coordinates.lng],
        zoom: 14,
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // High contrast, clear CartoDB Positron tiles for sleek modern delivery UI
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;

      // Custom Restaurant Icon
      const restaurantIcon = L.divIcon({
        className: 'custom-restaurant-pin',
        html: `
          <div style="background-color: #ef4444; color: white; width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4); border: 2px solid white;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
              <path d="M2 7h20"/>
            </svg>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

      // Custom Customer Destination Icon
      const customerIcon = L.divIcon({
        className: 'custom-customer-pin',
        html: `
          <div style="background-color: #10b981; color: white; width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); border: 2px solid white;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            </svg>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

      L.marker([restaurant.coordinates.lat, restaurant.coordinates.lng], { icon: restaurantIcon })
        .addTo(map)
        .bindPopup(`<strong>${restaurant.name}</strong><br/>Pickup Kitchen`);

      L.marker([customerLocation.lat, customerLocation.lng], { icon: customerIcon })
        .addTo(map)
        .bindPopup(`<strong>Your Delivery Destination</strong><br/>${customerLocation.street || 'Selected Drop-off'}`);

      // Initial fit bounds
      const bounds = L.latLngBounds([
        [restaurant.coordinates.lat, restaurant.coordinates.lng],
        [customerLocation.lat, customerLocation.lng],
      ]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      // Keep map alive for smooth state changes
    };
  }, [restaurant, customerLocation]);

  // Update Route Polylines and Moving Driver Marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || routeWaypoints.length === 0) return;

    const currentIdx = Math.min(currentWaypointIndex, routeWaypoints.length - 1);
    const traveledPoints = routeWaypoints.slice(0, currentIdx + 1).map(p => [p.lat, p.lng] as [number, number]);
    const remainingPoints = routeWaypoints.slice(currentIdx).map(p => [p.lat, p.lng] as [number, number]);

    // Update traveled line (Solid vibrant emerald)
    if (traveledPolylineRef.current) {
      traveledPolylineRef.current.setLatLngs(traveledPoints);
    } else {
      traveledPolylineRef.current = L.polyline(traveledPoints, {
        color: '#10b981',
        weight: 5,
        opacity: 0.85,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);
    }

    // Update remaining line (Dashed amber road)
    if (remainingPolylineRef.current) {
      remainingPolylineRef.current.setLatLngs(remainingPoints);
    } else {
      remainingPolylineRef.current = L.polyline(remainingPoints, {
        color: '#f59e0b',
        weight: 5,
        opacity: 0.7,
        dashArray: '8, 8',
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);
    }

    // Courier GPS position
    const courierPos = routeWaypoints[currentIdx] || restaurant.coordinates;
    const heading = driver?.headingDegrees || 0;

    const courierHtml = `
      <div class="custom-pin-pulse" style="transform: rotate(${heading}deg); transition: transform 0.4s ease-out;">
        <div style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; width: 44px; height: 44px; border-radius: 9999px; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 20px rgba(245, 158, 11, 0.6); border: 3px solid #ffffff;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18.5" cy="17.5" r="3.5"/>
            <circle cx="5.5" cy="17.5" r="3.5"/>
            <circle cx="15" cy="5" r="1"/>
            <path d="M12 17.5V14l-3-3 4-3 2 3h2"/>
          </svg>
        </div>
      </div>
    `;

    const courierIcon = L.divIcon({
      className: 'courier-gps-icon',
      html: courierHtml,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    if (driverMarkerRef.current) {
      driverMarkerRef.current.setLatLng([courierPos.lat, courierPos.lng]);
      driverMarkerRef.current.setIcon(courierIcon);
    } else {
      driverMarkerRef.current = L.marker([courierPos.lat, courierPos.lng], { icon: courierIcon })
        .addTo(map)
        .bindPopup(`<strong>${driver?.name || 'Courier'}</strong><br/>Live GPS Signal Active 📡`);
    }
  }, [routeWaypoints, currentWaypointIndex, driver, restaurant.coordinates]);

  const handleCenterOnDriver = () => {
    if (!mapInstanceRef.current || !routeWaypoints.length) return;
    const currentIdx = Math.min(currentWaypointIndex, routeWaypoints.length - 1);
    const pos = routeWaypoints[currentIdx];
    mapInstanceRef.current.setView([pos.lat, pos.lng], 16, { animate: true });
  };

  const handleFitRoute = () => {
    if (!mapInstanceRef.current) return;
    const bounds = L.latLngBounds([
      [restaurant.coordinates.lat, restaurant.coordinates.lng],
      [customerLocation.lat, customerLocation.lng],
    ]);
    mapInstanceRef.current.fitBounds(bounds, { padding: [60, 60], animate: true });
  };

  return (
    <div className="relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden shadow-inner border border-stone-200 bg-stone-100">
      {/* Map Target Canvas */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[360px]" />

      {/* Floating GPS Map Overlay Controls */}
      <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
        <button
          id="btn-center-courier"
          onClick={handleCenterOnDriver}
          title="Center on Live Courier"
          className="flex items-center gap-1.5 px-3 py-2 bg-white/95 backdrop-blur-md text-stone-800 text-xs font-semibold rounded-xl shadow-md border border-stone-200 hover:bg-amber-50 hover:text-amber-700 transition-all cursor-pointer"
        >
          <LocateFixed className="w-4 h-4 text-amber-600" />
          <span>Follow Courier</span>
        </button>

        <button
          id="btn-fit-full-route"
          onClick={handleFitRoute}
          title="View Full Route"
          className="flex items-center gap-1.5 px-3 py-2 bg-white/95 backdrop-blur-md text-stone-800 text-xs font-semibold rounded-xl shadow-md border border-stone-200 hover:bg-stone-50 transition-all cursor-pointer"
        >
          <Compass className="w-4 h-4 text-stone-600" />
          <span>Full Route</span>
        </button>
      </div>

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-[400] bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-stone-200 flex items-center gap-4 text-xs font-medium text-stone-700">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-red-200" />
          <span>Kitchen</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-amber-200 animate-pulse" />
          <span>Courier GPS</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
          <span>You</span>
        </div>
      </div>
    </div>
  );
};
