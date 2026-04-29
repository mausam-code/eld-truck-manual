from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response
from .services import get_route
from .hos import generate_eld_logs

# Create your views here.
@api_view(['POST'])
def calculate_trip(request):
    origin = request.data.get("origin") #"lng,lat"
    destination = request.data.get("destination")
    cycle_used = float(request.data.get("cycle_used",0))

    route = get_route(origin, destination)
    print('route', route)
    logs = generate_eld_logs(
        total_hours = route["duration_hr"],
        cycle_used = cycle_used
    )
    print('logs', logs)

    return Response({
        "route": route,
        "logs": logs
    })