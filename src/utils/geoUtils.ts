import { Coordinates } from '../types';

/**
 * Calculates the great-circle distance between two points on the Earth (Haversine formula in km).
 */
export function calculateDistanceKm(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth radius in km
  const dLat = ((coord2.lat - coord1.lat) * Math.PI) / 180;
  const dLng = ((coord2.lng - coord1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((coord1.lat * Math.PI) / 180) *
      Math.cos((coord2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(2));
}

/**
 * Calculates heading in degrees (0-360) from start to end point.
 */
export function calculateBearingDegrees(start: Coordinates, end: Coordinates): number {
  const lat1 = (start.lat * Math.PI) / 180;
  const lat2 = (end.lat * Math.PI) / 180;
  const dLng = ((end.lng - start.lng) * Math.PI) / 180;

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

/**
 * Generates realistic street-grid waypoints between two coordinates.
 */
export function generateRouteWaypoints(start: Coordinates, end: Coordinates, stepsCount = 20): Coordinates[] {
  const waypoints: Coordinates[] = [];
  
  // Introduce Manhattan/grid-like bends for authentic GPS route navigation
  const midLat = start.lat + (end.lat - start.lat) * 0.45;
  const midLng = start.lng + (end.lng - start.lng) * 0.55;
  
  const midPoint1: Coordinates = {
    lat: midLat + 0.0015,
    lng: start.lng + (midLng - start.lng) * 0.5,
  };
  const midPoint2: Coordinates = {
    lat: midLat,
    lng: midLng,
  };
  const midPoint3: Coordinates = {
    lat: end.lat - (end.lat - midLat) * 0.3,
    lng: midLng + (end.lng - midLng) * 0.7,
  };

  const keyPoints = [start, midPoint1, midPoint2, midPoint3, end];
  
  for (let i = 0; i < keyPoints.length - 1; i++) {
    const segmentStart = keyPoints[i];
    const segmentEnd = keyPoints[i + 1];
    const subSteps = Math.floor(stepsCount / (keyPoints.length - 1));
    
    for (let j = 0; j <= subSteps; j++) {
      const t = j / subSteps;
      waypoints.push({
        lat: segmentStart.lat + (segmentEnd.lat - segmentStart.lat) * t,
        lng: segmentStart.lng + (segmentEnd.lng - segmentStart.lng) * t,
      });
    }
  }

  return waypoints;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getTurnInstruction(progressRatio: number, remainingKm: number, lang: 'en' | 'km' | 'zh' = 'en'): string {
  const metersLeft = Math.round(remainingKm * 1000);

  if (lang === 'km') {
    if (progressRatio < 0.1) return 'អ្នកដឹកបានចាកចេញពីផ្ទះបាយភោជនីយដ្ឋានតាមមហាវិថីធំ';
    if (progressRatio < 0.3) return 'បត់ស្តាំចូលមហាវិថីធំក្នុងចម្ងាយ ១២០ ម៉ែត្រ';
    if (progressRatio < 0.55) return 'បន្តដំណើរត្រង់កាត់តាមមហាវិថីកណ្តាលទីក្រុង';
    if (progressRatio < 0.8) return 'បត់ឆ្វេងឆ្ពោះទៅកាន់តំបន់អាសយដ្ឋានរបស់អ្នក';
    if (progressRatio < 0.95) return `ជិតដល់ទីតាំងដឹកជញ្ជូនហើយ (នៅសល់ប្រហែល ${metersLeft} ម៉ែត្រ)`;
    return 'អ្នកដឹកជញ្ជូនបានមកដល់មុខផ្ទះរបស់អ្នកហើយ!';
  }

  if (lang === 'zh') {
    if (progressRatio < 0.1) return '骑手已从后厨取餐出发，驶入主干道';
    if (progressRatio < 0.3) return '前方120米右转进入中央林荫大道';
    if (progressRatio < 0.55) return '沿中心交通走廊全速直行';
    if (progressRatio < 0.8) return '前方左转进入目的地区域街区';
    if (progressRatio < 0.95) return `即将到达送餐地点（距离约 ${metersLeft} 米）`;
    return '骑手已到达您的门前，请准备取餐！';
  }

  if (progressRatio < 0.1) {
    return 'Departing restaurant kitchen on main avenue';
  } else if (progressRatio < 0.3) {
    return 'Turn right onto Grand Boulevard in 120m';
  } else if (progressRatio < 0.55) {
    return 'Continue straight through central transit corridor';
  } else if (progressRatio < 0.8) {
    return 'Turn left toward destination neighborhood';
  } else if (progressRatio < 0.95) {
    return `Approaching drop-off location (${metersLeft}m away)`;
  } else {
    return 'Courier is arriving at your door!';
  }
}

