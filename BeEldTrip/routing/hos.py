MAX_DRIVE_HOURS = 11
MAX_DUTY_HOURS = 14
CYCLE_LIMIT = 70


def generate_eld_logs(total_hours, cycle_used):
    logs = []
    day = 1

    remaining_cycle = CYCLE_LIMIT - cycle_used
    remaining_drive = total_hours

    while remaining_drive > 0 and remaining_cycle > 0:
        drive_today = min(MAX_DRIVE_HOURS, remaining_drive)
        duty_today = min(MAX_DUTY_HOURS, drive_today + 1) # +1 hour for pickup/drop

        logs.append({
            "day":day,
            "segments":[
                {"status":"ON", "from": 0, "to": 1},
                {"status":"D","from":1,"to":1 + drive_today},
                {"status": "OFF", "from": 1 + drive_today, "to": 24}
            ]
        })

        remaining_drive -= drive_today
        remaining_cycle -= duty_today
        day += 1

    return logs 