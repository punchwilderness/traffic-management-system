import time
import threading
import requests
import pandas as pd
from datetime import datetime


JUNCTIONS = ["01", "02", "03", "04", "05", "06"]  # All junction IDs
LANES = [0, 1, 2, 3]
PREDICT_URL = "http://localhost:5000/predict" 
SIGNAL_UPDATE_URL = "http://localhost:3000/api/signals/update" 
VEHICLE_COUNT_API_TEMPLATE = "http://127.0.0.1:5000/vehicle_count/{}"

CROSSING_TIMES = {
    "car": 7,
    "motorcycle": 4,
    "truck": 9,
    "bus": 8,
}

stop_event = threading.Event()

def fetch_weather():
    return {
        "weather_condition": 1,
        "temperature": 28.0,
        "humidity": 55.0,
        "event_indicator": 0
    }

def fetch_vehicle_count(lane):
    try:
        response = requests.get(VEHICLE_COUNT_API_TEMPLATE.format(lane))
        response.raise_for_status()
        return response.json().get("counts", {})
    except Exception as e:
        print(f"Failed to fetch vehicle count for lane {lane}: {e}")
        return {}

def calculate_base_gst(vehicle_count):
    total_time = 0
    for vehicle_type, count in vehicle_count.items():
        total_time += count * CROSSING_TIMES.get(vehicle_type, 2)
    return total_time / len(LANES) if total_time > 0 else 10 

def get_adjustment_factor(input_data):
    try:
        response = requests.post(PREDICT_URL, json=input_data.to_dict(orient="records")[0])
        response.raise_for_status()
        adjustment_percent = response.json().get("adjustment_factor", 0)
        return adjustment_percent  
    except Exception as e:
        print(f"Adjustment fetch error: {e}")
        return 0  

def update_signal_state(junction_id, current_lane, gst):
    signal_state = [{
        "lane": lane,
        "signal": "green" if lane == current_lane else "red",
        "gst": gst if lane == current_lane else 0
    } for lane in LANES]

    payload = {
        "junctionId": junction_id,
        "signalState": signal_state
    }

    try:
        res = requests.post(SIGNAL_UPDATE_URL, json=payload)
        res.raise_for_status()
        print(f"✅ Junction {junction_id} - Signals updated: Lane {current_lane} is GREEN for {gst}s")
    except Exception as e:
        print(f"❌ Junction {junction_id} - Failed to update signal state: {e}")

def signal_controller_loop(junction_id):
    print(f"🚦 Starting signal controller for Junction {junction_id}")
    
    while not stop_event.is_set():
        for lane in LANES:
            if stop_event.is_set():
                break
            
            print(f"\n🟢 Junction {junction_id} - Processing Lane {lane}")
            
           
            vehicle_count = fetch_vehicle_count(lane)
            
            
            if not vehicle_count:
                import random
                vehicle_count = {
                    "car": random.randint(2, 8),
                    "motorcycle": random.randint(1, 4),
                    "bus": random.randint(0, 2),
                    "truck": random.randint(0, 2)
                }
            
            print(f"📊 Junction {junction_id} - Vehicle count: {vehicle_count}")
            base_gst = calculate_base_gst(vehicle_count)

            now = datetime.now()
            weather = fetch_weather()

            input_data = pd.DataFrame({
                "Time_of_Day": [now.hour],
                "Day_of_Week": [now.weekday()],
                "Month": [now.month],
                "Weather_Condition": [weather["weather_condition"]],
                "Temperature": [weather["temperature"]],
                "Humidity": [weather["humidity"]],
                "Traffic_Volume": [sum(vehicle_count.values())],
                "Event_Indicator": [weather["event_indicator"]]
            })

            adjustment_percent = get_adjustment_factor(input_data)
            print(f"Junction {junction_id} - Adjustment factor: {adjustment_percent}%")

            final_gst = base_gst * (1 + (adjustment_percent / 100)) 
            final_gst = max(5, min(60, int(final_gst)))  # Clamp between 5 and 60 seconds
            print(f"🕐 Junction {junction_id} - Final GST for lane {lane}: {final_gst} seconds")

            update_signal_state(junction_id, lane, final_gst)

            time.sleep(final_gst)

def run_signal_controller():
    """Run signal controllers for all junctions"""
    threads = []
    
    for junction_id in JUNCTIONS:
        thread = threading.Thread(
            target=signal_controller_loop, 
            args=(junction_id,), 
            daemon=True
        )
        thread.start()
        threads.append(thread)
        print(f"✅ Started controller thread for Junction {junction_id}")
    
    # Keep the main thread alive
    try:
        for thread in threads:
            thread.join()
    except KeyboardInterrupt:
        print("\n🛑 Stopping all signal controllers...")
        stop_event.set()