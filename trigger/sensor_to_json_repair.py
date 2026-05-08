import asyncio
import json
from bleak import BleakScanner
from datetime import datetime

# dictionary with devices, mac address first then whatever name
MY_DEVICES = {
    "C3:00:00:42:38:BA": "Repair_Button",  
}

# asynchronous function, used to handle tasks without laptop freezing
async def run_scan():
    print("---  Scanning for Minew Sensors ---")
    print("Hold the button or shake the tag to test.")

    def detection_callback(device, adv_data):
        if device.address in MY_DEVICES:
            timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]
            
            combined_data = ""
            if adv_data.manufacturer_data:
                combined_data += "".join([val.hex() for val in adv_data.manufacturer_data.values()])
            
            if adv_data.service_data:
                combined_data += "".join([val.hex() for val in adv_data.service_data.values()])

            # --- NEW: Extract Vibration Intensity ---
            vibration_value = 0
            if len(combined_data) >= 12:
                try:
                    # Extracting the vibration bytes (usually index 8 to 12)
                    vibration_hex = combined_data[8:12]
                    vibration_value = int(vibration_hex, 16)
                except ValueError:
                    vibration_value = 0

            # trigger interpretation, default is Idle
            # --- Updated Trigger Interpretation ---
            status_msg = "Idle"

            if len(combined_data) >= 2:
                actual_status = combined_data[-2:] # Grabs the last 2 chars
                
                if actual_status == "02":
                    status_msg = "📳 MOTION/SHAKE DETECTED!"
                elif actual_status == "03":
                    status_msg = "🚨 REPAIR BUTTON PRESSED!"
                elif actual_status == "01":
                    status_msg = "System is IDLE"
                else:
                    status_msg = f"Unknown State ({actual_status})"

            # print in terminal (Added Vibration to the display)
            print(f"[{timestamp}] {MY_DEVICES[device.address]} | RSSI: {adv_data.rssi} | {status_msg} | Vibration: {vibration_value}")
            if combined_data:
                print(f"   Hex: {combined_data}")

            # save to JSON
            log_entry = {
                "time": timestamp,
                "id": MY_DEVICES[device.address],
                "rssi": adv_data.rssi,
                "hex": combined_data,
                "status": status_msg,
                "vibration": vibration_value  # Added vibration to JSON
            }
            with open("sensor_log_repair.jsonl", "a") as f:
                f.write(json.dumps(log_entry) + "\n")

    # start the scanner
    async with BleakScanner(detection_callback, scanning_mode="active") as scanner:
        while True:
            await asyncio.sleep(0.1) 

# main functions
if __name__ == "__main__":
    try:
        asyncio.run(run_scan())
    except KeyboardInterrupt:
        print("\nStopping Scan...")