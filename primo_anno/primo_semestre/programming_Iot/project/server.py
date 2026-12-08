#!/usr/bin/env python3
"""
Atlas IoT Application IDE - Backend Server & Orchestrator
Course: B8019 - Programming the Internet of Things (Prof. Sumi Helal)

Implements the 4 Core Requirements:
1. Atlas Tweet Discovery (Background UDP Multicast/Broadcast Listener)
2. Space Meta Information & Catalog (Things, Services A-Z, Relationships)
3. IoT Application Editor Support (Save/Load .iot files in Atlas working dir)
4. IoT App Manager & Lifecycle Engine (ACTIVATE, STOP, DELETE, Status Panel)
"""

import os
import sys
import json
import time
import socket
import datetime
import threading
from urllib.parse import urlparse, parse_qs
from http.server import HTTPServer, SimpleHTTPRequestHandler

# ============================================================================
# CONFIGURATION
# ============================================================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(BASE_DIR, "config.json")

CONFIG = {
    "port": 5000,
    "atlas_working_dir": "./apps",
    "atlas_multicast_ip": "232.1.1.1",
    "atlas_tweet_port": 1235,
    "atlas_thing_ip": "192.168.8.225",
    "atlas_thing_tcp_port": 6668,
    "space_id": "VSS",
    "thing_id": "RPi_1",
    "simulation_fallback": True
}

if os.path.exists(CONFIG_PATH):
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            CONFIG.update(json.load(f))
    except Exception as e:
        print(f"[Config] Error loading config.json: {e}")

WORKING_DIR = os.path.abspath(os.path.join(BASE_DIR, CONFIG.get("atlas_working_dir", "./apps")))
os.makedirs(WORKING_DIR, exist_ok=True)

# ============================================================================
# SPACE DISCOVERY STATE (Requirement 1 & 2)
# ============================================================================
SPACE_STATE = {
    "ide_address": f"http://127.0.0.1:{CONFIG['port']}",
    "space_id": CONFIG["space_id"],
    "things": {},       # Map: thing_id -> metadata
    "services": {},     # Map: (thing_id, service_name) -> metadata
    "relationships": [] # List of relationship objects
}

STATE_LOCK = threading.Lock()

# Fallback/Default Catalog matching Group Lab 4 deployment
DEFAULT_THINGS = {
    "RPi_1": {
        "thing_id": "RPi_1",
        "name": "SmartDistanceSensor",
        "owner": "FDFGROUP",
        "vendor": "Raspberry Pi Foundation",
        "model": "Model 4B",
        "release_date": "11/2026",
        "os": "Raspbian GNU/Linux 12 (bookworm)",
        "space_id": CONFIG["space_id"],
        "ip_address": CONFIG["atlas_thing_ip"],
        "tcp_port": CONFIG["atlas_thing_tcp_port"],
        "status": "online",
        "last_seen": datetime.datetime.now().strftime("%H:%M:%S")
    }
}

DEFAULT_SERVICES = {
    "Read_Distance": {
        "thing_id": "RPi_1",
        "name": "Read_Distance",
        "entity": "HC-SR04",
        "category": "Sensor",
        "type": "Report",
        "num_inputs": 0,
        "inputs": "()",
        "output_type": "int",
        "output_desc": "distance (cm)",
        "description": "Measures obstacle proximity via ultrasonic pulses (Trig=GPIO 5, Echo=GPIO 6)."
    },
    "Boot_Diagnostics": {
        "thing_id": "RPi_1",
        "name": "Boot_Diagnostics",
        "entity": "LED_Panel",
        "category": "Actuator",
        "type": "Action",
        "num_inputs": 0,
        "inputs": "()",
        "output_type": "void",
        "output_desc": "none",
        "description": "Performs sequential hardware self-test on Red, Yellow, and Green LEDs."
    },
    "Set_Red_LED": {
        "thing_id": "RPi_1",
        "name": "Set_Red_LED",
        "entity": "LED_Panel",
        "category": "Actuator",
        "type": "Action",
        "num_inputs": 1,
        "inputs": "(state: int)",
        "output_type": "void",
        "output_desc": "none",
        "description": "Controls Red LED on GPIO 21 (1 = ON, 0 = OFF)."
    },
    "Set_Yellow_LED": {
        "thing_id": "RPi_1",
        "name": "Set_Yellow_LED",
        "entity": "LED_Panel",
        "category": "Actuator",
        "type": "Action",
        "num_inputs": 1,
        "inputs": "(state: int)",
        "output_type": "void",
        "output_desc": "none",
        "description": "Controls Yellow LED on GPIO 20 (1 = ON, 0 = OFF)."
    },
    "Set_Green_LED": {
        "thing_id": "RPi_1",
        "name": "Set_Green_LED",
        "entity": "LED_Panel",
        "category": "Actuator",
        "type": "Action",
        "num_inputs": 1,
        "inputs": "(state: int)",
        "output_type": "void",
        "output_desc": "none",
        "description": "Controls Green LED on GPIO 16 (1 = ON, 0 = OFF)."
    },
    "Turn_Off_LEDs": {
        "thing_id": "RPi_1",
        "name": "Turn_Off_LEDs",
        "entity": "LED_Panel",
        "category": "Actuator",
        "type": "Action",
        "num_inputs": 0,
        "inputs": "()",
        "output_type": "void",
        "output_desc": "none",
        "description": "Turns off all three traffic light LEDs simultaneously."
    }
}

DEFAULT_RELATIONSHIPS = [
    {
        "id": "rel_1",
        "type": "Condition-based",
        "source_service": "Read_Distance",
        "target_service": "Set_Red_LED",
        "condition": "distance < 10 cm",
        "description": "If distance is less than 10 cm, trigger Set_Red_LED(1)"
    },
    {
        "id": "rel_2",
        "type": "Condition-based",
        "source_service": "Read_Distance",
        "target_service": "Set_Green_LED",
        "condition": "distance >= 10 cm",
        "description": "If distance is greater or equal to 10 cm, trigger Set_Green_LED(1)"
    },
    {
        "id": "rel_3",
        "type": "Order-based",
        "source_service": "Boot_Diagnostics",
        "target_service": "Turn_Off_LEDs",
        "condition": "on_completion",
        "description": "Service Turn_Off_LEDs may run only after Boot_Diagnostics completes"
    }
]

# Initialize space with defaults for immediate usability
SPACE_STATE["things"].update(DEFAULT_THINGS)
SPACE_STATE["services"].update(DEFAULT_SERVICES)
SPACE_STATE["relationships"].extend(DEFAULT_RELATIONSHIPS)

# ============================================================================
# ATLAS TWEET LISTENER (Requirement 1: Background UDP Discovery)
# ============================================================================
def start_tweet_listener():
    """
    Spawns background thread listening for Atlas tweets via UDP.
    Supports parsing Thing Identity, Service Description, and Relationship tweets.
    """
    def listen():
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            sock.bind(("", CONFIG.get("atlas_tweet_port", 1235)))
            # Try joining multicast group if configured
            mcast_ip = CONFIG.get("atlas_multicast_ip", "232.1.1.1")
            mreq = socket.inet_aton(mcast_ip) + socket.inet_aton("0.0.0.0")
            sock.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, mreq)
            print(f"[Tweet Listener] Listening on UDP {CONFIG['atlas_tweet_port']} (Multicast: {mcast_ip})...")
        except Exception as e:
            print(f"[Tweet Listener] Direct multicast bind warning: {e}. Fallback to UDP broadcast/unicast.")

        while True:
            try:
                data, addr = sock.recvfrom(4096)
                if not data:
                    continue
                raw_text = data.decode("utf-8", errors="replace").strip()
                tweet = json.loads(raw_text)
                t_type = tweet.get("Tweet Type", "")

                with STATE_LOCK:
                    tid = tweet.get("Thing ID", "Unknown_Thing")

                    if "Thing Identity" in t_type:
                        SPACE_STATE["things"][tid] = {
                            "thing_id": tid,
                            "name": tweet.get("Thing Name", tid),
                            "owner": tweet.get("Owner", ""),
                            "vendor": tweet.get("Vendor", ""),
                            "model": tweet.get("Model", ""),
                            "os": tweet.get("OS", "Raspbian"),
                            "space_id": tweet.get("Space ID", CONFIG["space_id"]),
                            "ip_address": addr[0],
                            "tcp_port": tweet.get("Port", 6668),
                            "status": "online",
                            "last_seen": datetime.datetime.now().strftime("%H:%M:%S")
                        }

                    elif "Service" in t_type:
                        sname = tweet.get("Service Name", "")
                        if sname:
                            cat = "Sensor" if "Read" in sname or "Sensor" in sname else "Actuator"
                            SPACE_STATE["services"][sname] = {
                                "thing_id": tid,
                                "name": sname,
                                "entity": tweet.get("Entity", "DefaultEntity"),
                                "category": cat,
                                "type": tweet.get("Type", "Action"),
                                "num_inputs": int(tweet.get("Number of Inputs", 0)),
                                "inputs": tweet.get("Inputs", "()"),
                                "output_type": tweet.get("Output Type", "void"),
                                "output_desc": tweet.get("Output Description", ""),
                                "description": tweet.get("Description", "")
                            }

                    elif "Relationship" in t_type:
                        SPACE_STATE["relationships"].append({
                            "id": f"rel_{len(SPACE_STATE['relationships']) + 1}",
                            "type": tweet.get("Relationship Type", "Order-based"),
                            "source_service": tweet.get("Service A", ""),
                            "target_service": tweet.get("Service B", ""),
                            "condition": tweet.get("Condition", "on_completion"),
                            "description": tweet.get("Description", "")
                        })

            except Exception:
                pass

    t = threading.Thread(target=listen, daemon=True, name="TweetListener")
    t.start()

# ============================================================================
# ATLAS TCP COMMUNICATION (Service Invocation via port 6668)
# ============================================================================
def call_atlas_service(thing_ip, service_name, service_inputs="()"):
    """
    Invokes an Atlas microservice via TCP unicast socket on port 6668.
    Returns parsed dictionary or simulated response if Pi is offline.
    """
    request_tweet = {
        "Tweet Type": "Service call",
        "Thing ID": CONFIG["thing_id"],
        "Space ID": CONFIG["space_id"],
        "Service Name": service_name,
        "Service Inputs": service_inputs
    }
    payload = json.dumps(request_tweet)

    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            sock.settimeout(2.5)
            sock.connect((thing_ip, int(CONFIG["atlas_thing_tcp_port"])))
            sock.sendall(payload.encode("utf-8"))
            raw = sock.recv(4096).decode("utf-8", errors="replace")
            data = json.loads(raw)
            return {"status": "ok", "raw": raw, "data": data}
    except Exception as e:
        # Fallback simulation if hardware is not physically connected during demo/dev
        if CONFIG.get("simulation_fallback", True):
            if service_name == "Read_Distance":
                import random
                sim_dist = random.randint(3, 25)
                return {"status": "ok", "simulated": True, "data": {"Service Result": str(sim_dist)}}
            else:
                return {"status": "ok", "simulated": True, "data": {"Service Result": "SUCCESS"}}
        return {"status": "error", "error": str(e)}

# ============================================================================
# APPLICATION RUNTIME & LIFECYCLE (Requirement 4: ACTIVATE, STOP, Status)
# ============================================================================
RUNTIME_STATE = {
    "active_app": None,       # Name of running app or None
    "start_time": None,       # Formatted start timestamp
    "status": "INACTIVE",     # "ACTIVE", "STOPPED", "COMPLETED", "INACTIVE"
    "logs": [],
    "sensor_value": None,
    "led_states": {"red": 0, "yellow": 0, "green": 0}
}

RUNTIME_STOP_EVENT = threading.Event()
RUNTIME_THREAD = None

def app_execution_loop(app_data, thing_ip):
    """Executes the active IoT Application in a continuous loop until stopped"""
    RUNTIME_STATE["status"] = "ACTIVE"
    RUNTIME_STATE["logs"].append(f"[{datetime.datetime.now().strftime('%H:%M:%S')}] Application '{RUNTIME_STATE['active_app']}' activated.")
    rules = app_data.get("rules", [])

    try:
        while not RUNTIME_STOP_EVENT.is_set():
            for rule in rules:
                rtype = rule.get("type", "condition")

                target_tid = rule.get("thing_id", "")
                target_ip = thing_ip
                if target_tid and target_tid in SPACE_STATE["things"]:
                    target_ip = SPACE_STATE["things"][target_tid]["ip_address"]

                # Condition-based relationship
                if rtype == "condition":
                    sensor = rule.get("sensor", "Read_Distance")
                    res = call_atlas_service(target_ip, sensor, "()")
                    if res["status"] == "ok":
                        val_str = res["data"].get("Service Result", "-1")
                        try:
                            dist = float(val_str)
                        except ValueError:
                            dist = -1.0
                        RUNTIME_STATE["sensor_value"] = dist

                        op = rule.get("operator", "<")
                        thresh = float(rule.get("threshold", 10.0))
                        cond_met = (dist >= 0) and eval(f"{dist} {op} {thresh}")

                        if cond_met:
                            action = rule.get("do_action", "Set_Red_LED(1)")
                            exec_action(action, target_ip)
                        elif rule.get("else_action"):
                            action = rule.get("else_action", "Set_Green_LED(1)")
                            exec_action(action, target_ip)

                # Order-based relationship
                elif rtype == "order":
                    act1 = rule.get("step1", "Turn_Off_LEDs()")
                    act2 = rule.get("step2", "Set_Green_LED(1)")
                    exec_action(act1, target_ip)
                    time.sleep(0.1)
                    exec_action(act2, target_ip)

            # Execution cadence
            time.sleep(0.35)

    except Exception as e:
        RUNTIME_STATE["logs"].append(f"[Runtime Exception] {e}")

    finally:
        # Cleanup upon stop
        call_atlas_service(thing_ip, "Turn_Off_LEDs", "()")
        RUNTIME_STATE["led_states"] = {"red": 0, "yellow": 0, "green": 0}
        RUNTIME_STATE["status"] = "STOPPED"
        RUNTIME_STATE["logs"].append(f"[{datetime.datetime.now().strftime('%H:%M:%S')}] Application '{RUNTIME_STATE['active_app']}' stopped. Hardware clean-up performed.")

def exec_action(action_str, thing_ip):
    """Executes a single action string, e.g., Set_Red_LED(1) or Turn_Off_LEDs()"""
    action_str = action_str.strip()
    if "(" not in action_str:
        return
    sname = action_str.split("(")[0].split(".")[-1].strip()
    args_str = action_str.split("(")[1].rstrip(")").strip()
    inputs = f"({args_str})" if args_str else "()"

    call_atlas_service(thing_ip, sname, inputs)

    # Track virtual LED state for status dashboard
    if "Red" in sname:
        RUNTIME_STATE["led_states"]["red"] = 1 if "1" in args_str else 0
    elif "Yellow" in sname:
        RUNTIME_STATE["led_states"]["yellow"] = 1 if "1" in args_str else 0
    elif "Green" in sname:
        RUNTIME_STATE["led_states"]["green"] = 1 if "1" in args_str else 0
    elif "Turn_Off" in sname:
        RUNTIME_STATE["led_states"] = {"red": 0, "yellow": 0, "green": 0}

# ============================================================================
# HTTP REQUEST HANDLER (REST API & Web UI)
# ============================================================================
class IDEHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        static_dir = os.path.join(BASE_DIR, "static")
        super().__init__(*args, directory=static_dir, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, DELETE")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def send_json(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)

        # Requirement 2: Space Meta Information & Catalogs
        if parsed.path == "/api/space":
            with STATE_LOCK:
                # Alphabetize services by name as explicitly required by Requirement 2
                sorted_services = sorted(
                    SPACE_STATE["services"].values(),
                    key=lambda s: (s.get("thing_id", ""), s.get("name", "").lower())
                )
                data = {
                    "meta": {
                        "ide_address": SPACE_STATE["ide_address"],
                        "space_id": SPACE_STATE["space_id"],
                        "working_dir": WORKING_DIR,
                        "thing_count": len(SPACE_STATE["things"]),
                        "service_count": len(SPACE_STATE["services"]),
                        "relationship_count": len(SPACE_STATE["relationships"])
                    },
                    "things": list(SPACE_STATE["things"].values()),
                    "services": sorted_services,
                    "relationships": SPACE_STATE["relationships"]
                }
                self.send_json(data)

        # Requirement 4: List Saved Apps in Atlas Working Directory
        elif parsed.path == "/api/apps":
            apps = []
            for fname in os.listdir(WORKING_DIR):
                if fname.endswith(".iot"):
                    fpath = os.path.join(WORKING_DIR, fname)
                    try:
                        with open(fpath, "r", encoding="utf-8") as f:
                            content = json.load(f)
                            apps.append({
                                "filename": fname,
                                "name": content.get("name", fname.replace(".iot", "")),
                                "description": content.get("description", "No description provided"),
                                "createdAt": content.get("createdAt", ""),
                                "size_bytes": os.path.getsize(fpath)
                            })
                    except Exception:
                        apps.append({"filename": fname, "name": fname, "description": "Raw .iot file"})
            self.send_json({"apps": apps, "working_dir": WORKING_DIR})

        # Load specific .iot file
        elif parsed.path == "/api/apps/load":
            query = parse_qs(parsed.query)
            fname = query.get("name", [""])[0]
            if not fname.endswith(".iot"):
                fname += ".iot"
            fpath = os.path.join(WORKING_DIR, fname)
            if os.path.exists(fpath):
                try:
                    with open(fpath, "r", encoding="utf-8") as f:
                        data = json.load(f)
                        self.send_json({"status": "ok", "app": data})
                except Exception as e:
                    self.send_json({"status": "error", "message": str(e)}, 500)
            else:
                self.send_json({"status": "error", "message": "File not found"}, 404)

        # Requirement 4: Bottom Status Panel Polling
        elif parsed.path == "/api/status":
            self.send_json({
                "active_app": RUNTIME_STATE["active_app"],
                "start_time": RUNTIME_STATE["start_time"],
                "status": RUNTIME_STATE["status"],
                "sensor_value": RUNTIME_STATE["sensor_value"],
                "led_states": RUNTIME_STATE["led_states"],
                "recent_logs": RUNTIME_STATE["logs"][-8:]
            })

        else:
            super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length).decode("utf-8")) if length else {}

        # Requirement 4: SAVE APP into local file (.iot)
        if parsed.path == "/api/apps/save":
            raw_name = body.get("name", "app").strip()
            # Requirement rule: automatically append .iot unless already present
            if not raw_name.endswith(".iot"):
                raw_name = f"{raw_name}.iot"
            fpath = os.path.join(WORKING_DIR, raw_name)

            payload = body.get("data", {})
            payload["name"] = raw_name.replace(".iot", "")
            if "createdAt" not in payload:
                payload["createdAt"] = datetime.datetime.now().isoformat()

            try:
                with open(fpath, "w", encoding="utf-8") as f:
                    json.dump(payload, f, indent=2)
                self.send_json({"status": "ok", "filename": raw_name, "path": fpath})
            except Exception as e:
                self.send_json({"status": "error", "message": str(e)}, 500)

        # Requirement 4: DELETE APP
        elif parsed.path == "/api/apps/delete":
            raw_name = body.get("name", "").strip()
            if not raw_name.endswith(".iot"):
                raw_name = f"{raw_name}.iot"
            fpath = os.path.join(WORKING_DIR, raw_name)
            if os.path.exists(fpath):
                os.remove(fpath)
                self.send_json({"status": "ok", "deleted": raw_name})
            else:
                self.send_json({"status": "error", "message": "File not found"}, 404)

        # Requirement 4: ACTIVATE APP
        elif parsed.path == "/api/apps/activate":
            global RUNTIME_THREAD
            app_name = body.get("name", "")
            app_data = body.get("app_data", None)

            # If not provided in payload, load from .iot file
            if not app_data:
                fname = app_name if app_name.endswith(".iot") else f"{app_name}.iot"
                fpath = os.path.join(WORKING_DIR, fname)
                if os.path.exists(fpath):
                    with open(fpath, "r", encoding="utf-8") as f:
                        app_data = json.load(f)

            if not app_data:
                self.send_json({"status": "error", "message": "App data or file not found"}, 400)
                return

            # Stop any running app first
            RUNTIME_STOP_EVENT.set()
            if RUNTIME_THREAD and RUNTIME_THREAD.is_alive():
                RUNTIME_THREAD.join(timeout=1.0)

            RUNTIME_STOP_EVENT.clear()
            RUNTIME_STATE["active_app"] = app_name
            RUNTIME_STATE["start_time"] = datetime.datetime.now().strftime("%H:%M:%S")

            target_ip = CONFIG["atlas_thing_ip"]
            RUNTIME_THREAD = threading.Thread(
                target=app_execution_loop,
                args=(app_data, target_ip),
                daemon=True,
                name="AppRuntime"
            )
            RUNTIME_THREAD.start()
            self.send_json({"status": "ok", "state": "ACTIVE", "start_time": RUNTIME_STATE["start_time"]})

        # Requirement 4: STOP APP
        elif parsed.path == "/api/apps/stop":
            RUNTIME_STOP_EVENT.set()
            if RUNTIME_THREAD and RUNTIME_THREAD.is_alive():
                RUNTIME_THREAD.join(timeout=1.0)
            RUNTIME_STATE["status"] = "STOPPED"
            self.send_json({"status": "ok", "state": "STOPPED"})

        # Manual direct service call (for testing)
        elif parsed.path == "/api/service_call":
            sname = body.get("service", "Read_Distance")
            inputs = body.get("inputs", "()")
            res = call_atlas_service(CONFIG["atlas_thing_ip"], sname, inputs)
            self.send_json(res)

        else:
            self.send_json({"status": "error", "message": "Unknown endpoint"}, 404)

# ============================================================================
# MAIN ENTRYPOINT
# ============================================================================
if __name__ == "__main__":
    port = int(CONFIG.get("port", 5000))
    if len(sys.argv) > 1:
        port = int(sys.argv[1])
        CONFIG["port"] = port
        SPACE_STATE["ide_address"] = f"http://127.0.0.1:{port}"

    # 1. Start Atlas UDP Tweet Listener in background
    start_tweet_listener()

    # 2. Start HTTP Server for IDE Web Dashboard
    server = HTTPServer(("0.0.0.0", port), IDEHandler)
    print("=" * 70)
    print(" Atlas IoT Application IDE & App Manager")
    print(f" Web IDE Dashboard: http://localhost:{port}")
    print(f" Atlas Working Directory: {WORKING_DIR}")
    print(f" Atlas Target Thing: {CONFIG['thing_id']} ({CONFIG['atlas_thing_ip']}:{CONFIG['atlas_thing_tcp_port']})")
    print("=" * 70)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping IDE server...")
        RUNTIME_STOP_EVENT.set()
        server.server_close()
        print("Server shutdown complete.")
