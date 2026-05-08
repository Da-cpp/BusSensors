import asyncio
import json
from bleak import BleakScanner
from datetime import datetime

# dictionary with devices, mac address first then whatever name
MY_DEVICES = {
    "C3:00:00:4A:F5:B7": "MSE01_Trigger",  
}

#asynchronoous function, used to to handle tasks without laptop freezing(so things can run in the background)
async def run_scan():
    print("---  Scanning for Minew Sensors ---")
    print("Hold the button or shake the tag to test.")

    def detection_callback(device, adv_data):
        if device.address in MY_DEVICES:
            timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]
            
            #extracting raw data first
            #minew devices save their data in manufacturer data but it sometimes can be found in service so we check

            combined_data = ""
            
            if adv_data.manufacturer_data:
                #most common for Minew sensors
                combined_data += "".join([val.hex() for val in adv_data.manufacturer_data.values()])
            
            if adv_data.service_data:
                #backup location for some firmware
                combined_data += "".join([val.hex() for val in adv_data.service_data.values()])

            #trigger interpretatio, default is Idle
            status_msg = "Idle"
            #minew sensors flip to a 01 byte when triggered
            if "01" in combined_data:
                status_msg = "TRIGGER DETECTED!"
            elif combined_data == "":
                status_msg = "Waiting for data burst."

            #print in terminal to Terminal
            print(f"[{timestamp}] {MY_DEVICES[device.address]} | RSSI: {adv_data.rssi} | {status_msg}")
            if combined_data:
                print(f"   Hex: {combined_data}")

            #save to JSON
            log_entry = {
                "time": timestamp,
                "id": MY_DEVICES[device.address],
                "rssi": adv_data.rssi,
                "hex": combined_data,
                "status": status_msg
            }
            with open("sensor_log_trigger.jsonl", "a") as f:
                f.write(json.dumps(log_entry) + "\n")

    #start the scanner
    # async with BleakScanner(detection_callback):
    async with BleakScanner(detection_callback, scanning_mode="active") as scanner:
        while True:
            await asyncio.sleep(0.1) # Fast polling for responsive triggers


#main functions
if __name__ == "__main__":
    try:
        asyncio.run(run_scan())
    except KeyboardInterrupt:
        print("\nStopping Scan...")