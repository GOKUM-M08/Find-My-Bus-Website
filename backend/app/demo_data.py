"""Simulated demonstration bus routes and metadata for the public Interactive Demo.

All coordinates represent illustrative paths along the Thiruvallur – Redhills – Chennai corridor
and MUST always be labeled as 'Interactive Demonstration – Simulated Bus Locations'.
Decoupled behind GET /api/demo/buses so it can later be replaced by the live GPS backend.
"""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Dict, List


def get_simulated_demo_fleet() -> Dict:
    """Return simulated buses, routes, and stops for public map demonstration."""
    now_iso = datetime.now(timezone.utc).isoformat()
    buses: List[Dict] = [
        {
            "id": "demo-bus-1",
            "busNumber": "TN 10 AB 6364",
            "routeCode": "Route 101",
            "routeName": "Tiruvallur → Redhills → College Main Gate",
            "status": "Moving",
            "speedKmh": 32,
            "baseSpeedKmh": 32,
            "color": "#2563EB",
            "nextStop": "College Main Gate",
            "etaMinutes": 14,
            "lastUpdated": now_iso,
            "stops": [
                {"name": "Tiruvallur Bus Stand", "time": "07:00 AM", "lat": 13.1436, "lng": 79.9089},
                {"name": "Palavedu", "time": "07:25 AM", "lat": 13.1731, "lng": 80.0255},
                {"name": "Redhills", "time": "07:50 AM", "lat": 13.1865, "lng": 80.1846},
                {"name": "Sholavaram", "time": "08:00 AM", "lat": 13.2314, "lng": 80.1636},
                {"name": "Karanodai", "time": "08:08 AM", "lat": 13.2571, "lng": 80.1550},
                {"name": "College Main Gate", "time": "08:20 AM", "lat": 13.2798, "lng": 80.1322},
            ],
            "path": [
                [13.1436, 79.9089],
                [13.1510, 79.9410],
                [13.1620, 79.9850],
                [13.1731, 80.0255],
                [13.1795, 80.0810],
                [13.1830, 80.1340],
                [13.1865, 80.1846],
                [13.2080, 80.1740],
                [13.2314, 80.1636],
                [13.2450, 80.1590],
                [13.2571, 80.1550],
                [13.2690, 80.1430],
                [13.2798, 80.1322],
            ],
        },
        {
            "id": "demo-bus-2",
            "busNumber": "TN 18 AB 6364",
            "routeCode": "Route 394",
            "routeName": "Avadi → Ambattur → Redhills → Campus",
            "status": "Approaching Stop",
            "speedKmh": 24,
            "baseSpeedKmh": 24,
            "color": "#0EA5E9",
            "nextStop": "Redhills Toll Junction",
            "etaMinutes": 8,
            "lastUpdated": now_iso,
            "stops": [
                {"name": "Avadi Depot", "time": "07:05 AM", "lat": 13.1143, "lng": 80.0970},
                {"name": "Ambattur OT", "time": "07:22 AM", "lat": 13.1143, "lng": 80.1548},
                {"name": "Puzhal Camp", "time": "07:42 AM", "lat": 13.1585, "lng": 80.2036},
                {"name": "Redhills Toll Junction", "time": "07:55 AM", "lat": 13.1920, "lng": 80.1870},
                {"name": "College Main Gate", "time": "08:22 AM", "lat": 13.2798, "lng": 80.1322},
            ],
            "path": [
                [13.1143, 80.0970],
                [13.1135, 80.1280],
                [13.1143, 80.1548],
                [13.1360, 80.1820],
                [13.1585, 80.2036],
                [13.1780, 80.1940],
                [13.1920, 80.1870],
                [13.2290, 80.1650],
                [13.2571, 80.1550],
                [13.2798, 80.1322],
            ],
        },
        {
            "id": "demo-bus-3",
            "busNumber": "RMKCET-395",
            "routeCode": "Route 395",
            "routeName": "Perambur → Madhavaram → Sholavaram → Campus",
            "status": "Slight Delay",
            "speedKmh": 18,
            "baseSpeedKmh": 18,
            "color": "#22D3EE",
            "nextStop": "Madhavaram Roundabout",
            "etaMinutes": 19,
            "lastUpdated": now_iso,
            "stops": [
                {"name": "Perambur Loco Works", "time": "06:55 AM", "lat": 13.1102, "lng": 80.2335},
                {"name": "Madhavaram Roundabout", "time": "07:18 AM", "lat": 13.1488, "lng": 80.2306},
                {"name": "Kavankarai", "time": "07:36 AM", "lat": 13.1730, "lng": 80.2010},
                {"name": "Sholavaram", "time": "07:58 AM", "lat": 13.2314, "lng": 80.1636},
                {"name": "College Main Gate", "time": "08:25 AM", "lat": 13.2798, "lng": 80.1322},
            ],
            "path": [
                [13.1102, 80.2335],
                [13.1280, 80.2320],
                [13.1488, 80.2306],
                [13.1620, 80.2150],
                [13.1730, 80.2010],
                [13.1950, 80.1840],
                [13.2314, 80.1636],
                [13.2571, 80.1550],
                [13.2798, 80.1322],
            ],
        },
        {
            "id": "demo-bus-4",
            "busNumber": "TN 09 CD 2418",
            "routeCode": "Route 212",
            "routeName": "Gummidipoondi → Panchetty → Karanodai → Campus",
            "status": "Moving",
            "speedKmh": 41,
            "baseSpeedKmh": 41,
            "color": "#6366F1",
            "nextStop": "Panchetty",
            "etaMinutes": 11,
            "lastUpdated": now_iso,
            "stops": [
                {"name": "Gummidipoondi", "time": "07:10 AM", "lat": 13.4070, "lng": 80.1112},
                {"name": "Kavaraipettai", "time": "07:24 AM", "lat": 13.3612, "lng": 80.1235},
                {"name": "Panchetty", "time": "07:40 AM", "lat": 13.3210, "lng": 80.1380},
                {"name": "Karanodai", "time": "08:02 AM", "lat": 13.2571, "lng": 80.1550},
                {"name": "College Main Gate", "time": "08:18 AM", "lat": 13.2798, "lng": 80.1322},
            ],
            "path": [
                [13.4070, 80.1112],
                [13.3850, 80.1160],
                [13.3612, 80.1235],
                [13.3410, 80.1300],
                [13.3210, 80.1380],
                [13.2980, 80.1450],
                [13.2750, 80.1490],
                [13.2798, 80.1322],
            ],
        },
    ]
    return {
        "disclaimer": "Interactive Demonstration – Simulated Bus Locations",
        "isSimulated": True,
        "generatedAt": now_iso,
        "buses": buses,
    }
