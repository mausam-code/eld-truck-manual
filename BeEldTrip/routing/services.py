import requests
from django.conf import settings

from dotenv import load_dotenv
import os

MAP_API = os.getenv('MAP_API')


def get_route(origin, destination):
    url = f"https://api.mapbox.com/directions/v5/mapbox/driving/{origin};{destination}"

    params = {
        "access_token": MAP_API,
        "geometries": "geojson"
    }

    response = requests.get(url, params = params)
    data = response.json()
    
    route = data['routes'][0]

    return {
        "distance_km": route['distance']/1000,
        "duration_hr": route['duration']/3600,
        "geometry": route['geometry']
    }