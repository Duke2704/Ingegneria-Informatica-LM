# Atlas IoT Application IDE & Manager

**Course**: B8019 - Programming the Internet of Things (Fall 2026)  
**Instructor**: Prof. Sumi Helal  
**Assignment**: Group Project – Atlas IoT Application IDE Development & Demonstration  
**Project Path**: `programming_Iot/project`

---

## 1. Overview & Architecture

This repository contains the full starter codebase and implementation for the **Atlas IoT Application IDE & Lifecycle Manager**. It extends the concepts from Lab 4 into an interactive, multi-tabbed web-based platform that interfaces directly with **Atlas Thing Middleware**.

All open-source libraries are bundled inside `static/vendor/` to allow completely offline execution in the lab and during live classroom demonstrations without requiring `npm` or external internet access.

```
project/
├── server.py                   # Python 3 Orchestrator (UDP tweet listener, TCP 6668 dispatch, .iot CRUD)
├── config.json                 # Space, IP, Port and working directory settings
├── README.md                   # Project documentation and user guide
├── apps/                       # Atlas Working Directory (stores persistent .iot files)
│   └── demo_proximity.iot      # Pre-built reference app (Lab 4 Part 2 demonstration)
└── static/
    ├── index.html              # 4-Tab IDE Dashboard & Bottom Status Panel
    ├── style.css               # Styling, custom node palettes, status panel animations
    ├── app.js                  # Space discovery, App Manager CRUD, CodeMirror, Status polling
    ├── flow_editor.js          # Drawflow GUI node editor (drag-and-drop, export/import)
    ├── relationships_graph.js  # vis-network Interactive Graph visualizer with physics
    └── vendor/                 # Offline bundled libraries (Bootstrap, vis-network, Drawflow, CodeMirror)
```

---

## 2. Requirement Mapping Checklist

| Requirement | Implementation Detail in this Project |
| :--- | :--- |
| **Req 1: Discover Atlas IoT Things** | `server.py` runs a background UDP daemon thread (`start_tweet_listener`) binding to port `1235` (and multicast `232.1.1.1`). It decodes JSON tweets for *Thing Identity*, *Service Description*, and *Relationship*. Includes immediate fallback catalog for testing when RPi is offline. |
| **Req 2: Display Space Meta Info & Tabs** | Top header displays IDE IP, Space ID (`VSS`), and live counts. 4 Tabs: <br>• **Things**: card view of RPi hardware, OS, vendor, IP and last seen tweet.<br>• **Services**: table sorted **alphabetically A-Z**, categorized into *Sensor* vs *Actuator* with input/output types.<br>• **Relationships**: interactive 2D graph powered by **`vis-network`** with physics simulation (dashed for Order-based, solid for Condition-based). |
| **Req 3: IoT Application Editor** | Dual-mode editor inside the Apps tab:<br>• **GUI Flow Editor (`Drawflow`)**: drag-and-drop palettes for Sensor, Condition, and Actuators with visual wire routing.<br>• **Text Editor (`CodeMirror`)**: dark-themed syntax editor for custom rule composition.<br>• Dedicated **Clear** and **Save App (.iot)** buttons. |
| **Req 4: IoT App Manager & Lifecycle** | • **SAVE APP**: saves app topology and rules into `.iot` files inside the configurable `./apps` folder, automatically ensuring `.iot` extension.<br>• **UPLOAD APP**: displays discovered apps in working dir; **double-clicking** an app loads it into the editor.<br>• **ACTIVATE**: launches execution life cycle in a dedicated background thread, invoking Atlas microservices on TCP port `6668`.<br>• **STOP**: halts execution, performs garbage collection / hardware reset (`Turn_Off_LEDs`), and updates status to `STOPPED`.<br>• **DELETE**: permanently removes `.iot` files from disk.<br>• **Status Panel**: fixed bottom bar tracking active app, start time, live status badge (`ACTIVE`/`STOPPED`), sensed distance (cm), and traffic light LED indicators. |

---

## 3. How to Run the IDE

### Step 1: Start the Python Backend
Open a terminal (PowerShell or Bash) in the project directory:

```powershell
cd C:\Users\Utente\Desktop\magistrale\primo_anno\primo_semestre\programming_Iot\project
python server.py
```
*(Optionally specify a custom port: `python server.py 5050`)*.

### Step 2: Open the Web Dashboard
Open your browser and navigate to:
```
http://localhost:5000
```

---

## 4. How to Test the Project

1. **Verify Space Discovery**:
   - Navigate to the **Things** tab: verify that `RPi_1` is listed with its IP address, model, and operating system.
   - Navigate to the **Services** tab: verify that services (`Boot_Diagnostics`, `Read_Distance`, `Set_Green_LED`, `Set_Red_LED`, `Set_Yellow_LED`, `Turn_Off_LEDs`) are sorted in alphabetical order (A-Z). Click **Test** on any service to trigger an individual call.
   - Navigate to the **Relationships** tab: explore the interactive graph rendered by `vis-network`. Click and drag nodes to see the physical spring layout.

2. **Load and Test an Existing App (UPLOAD APP)**:
   - Go to the **Apps** tab.
   - In the left sidebar, double-click `demo_proximity.iot`: notice that the visual flow is immediately reconstructed on the canvas with its connected nodes.

3. **Compose and Save a New App (SAVE APP)**:
   - Click **+ New** to clear the editor.
   - Use the buttons above the canvas (`+ Read_Distance`, `+ Condition (< 10 cm)`, `+ Set_Red_LED`, `+ Set_Green_LED`) to spawn blocks.
   - Connect the output of `Read_Distance` to `Condition`, connect Out 1 (TRUE) to `Set_Red_LED`, and Out 2 (FALSE) to `Set_Green_LED`.
   - Click **💾 Save App (.iot)**: enter a name (e.g. `my_alarm`). The file `my_alarm.iot` will appear in the `./apps` sidebar.

4. **Activate and Monitor Runtime Lifecycle (ACTIVATE / STOP)**:
   - Click **▶ ACTIVATE** on the bottom status panel:
     - The badge turns green with a pulsing `ACTIVE` animation.
     - The start time is recorded and displayed.
     - The measured distance updates in real time.
     - The virtual traffic light indicators (Red, Yellow, Green) update based on proximity.
   - Click **📋 Logs** to inspect the real-time execution trace.
   - Click **⏹ STOP**: the app halts cleanly, all LEDs are reset, and the status changes to `STOPPED`.
