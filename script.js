// ==================================
// SERAH OS - SYSTEM CORE
// ==================================

console.log("SERAH OS SYSTEM INITIALIZED");

// DIGITAL CLOCK

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const shortTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("clock").textContent = time;
    document.getElementById("topClock").textContent = shortTime;
}

updateClock();
setInterval(updateClock, 1000);


// START MENU

function toggleStart() {
    const menu = document.getElementById("startMenu");

    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}


// APPLICATION SYSTEM

function openApp(appName) {

    const area = document.getElementById("windowArea");

    const existing = document.getElementById("window-" + appName);

    if (existing) {
        existing.style.zIndex = Date.now();
        document.getElementById("startMenu").style.display = "none";
        return;
    }

    const apps = {

        files: {
            title: "📁 File Manager",
            content: `
                <h2>My Files</h2>
                <br>
                <p>📁 Documents</p>
                <br>
                <p>📁 Pictures</p>
                <br>
                <p>📁 Downloads</p>
                <br>
                <p>📁 Projects</p>
            `
        },

        calculator: {
            title: "🧮 Calculator",
            content: `
                <input type="text" id="calcDisplay"
                placeholder="0" readonly
                style="width:100%;padding:12px;font-size:22px;
                margin-bottom:12px;border-radius:8px;">

                <div class="calculator-buttons">
                    ${["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"].map(key =>
                        `<button onclick="calcPress('${key}')">${key}</button>`
                    ).join("")}
                </div>
            `
        },

        notes: {
            title: "📝 Notes",
            content: `
                <h2>My Notes</h2>
                <br>
                <textarea id="notesArea"
                placeholder="Write something..."
                style="width:100%;height:130px;padding:12px;
                border-radius:8px;"></textarea>
                <br><br>
                <button onclick="saveNotes()">Save Notes</button>
                <p id="notesStatus"></p>
            `
        },

        settings: {
            title: "⚙️ Settings",
            content: `
                <h2>System Settings</h2>
                <br>
                <p>Operating System: SERAH OS</p>
                <p>Version: 1.0</p>
                <p>Status: Online</p>
                <br>
                <button onclick="changeTheme()">Change Theme</button>
                <br><br>
                <button onclick="restartSystem()">Restart System</button>
            `
        }

    };

    const app = apps[appName];

    if (!app) return;

    const windowElement = document.createElement("div");

    windowElement.className = "app-window";
    windowElement.id = "window-" + appName;

    windowElement.innerHTML = `
        <div class="window-header">
            <strong>${app.title}</strong>
            <button onclick="closeApp('${appName}')">✕</button>
        </div>

        <div class="window-content">
            ${app.content}
        </div>
    `;

    area.appendChild(windowElement);

    document.getElementById("startMenu").style.display = "none";
}


// CLOSE APPLICATION

function closeApp(appName) {
    const app = document.getElementById("window-" + appName);

    if (app) {
        app.remove();
    }
}


// CALCULATOR

function calcPress(value) {
    const display = document.getElementById("calcDisplay");

    if (!display) return;

    if (value === "C") {
        display.value = "";
    }

    else if (value === "=") {
        try {
            if (!/^[0-9+\-*/.() ]+$/.test(display.value)) {
                throw new Error("Invalid expression");
            }

            const result = Function(
                '"use strict"; return (' + display.value + ')'
            )();

            if (!Number.isFinite(result)) {
                throw new Error("Invalid result");
            }

            display.value = result;
        }

        catch {
            display.value = "Error";
        }
    }

    else {
        if (display.value === "Error") {
            display.value = "";
        }

        display.value += value;
    }
}


// NOTES APPLICATION

function saveNotes() {
    const notes = document.getElementById("notesArea").value;

    localStorage.setItem("serahNotes", notes);

    document.getElementById("notesStatus").textContent =
        "Notes saved successfully!";
}


// LOAD SAVED NOTES WHEN OPENING NOTES APP

const originalOpenApp = openApp;

openApp = function(appName) {
    originalOpenApp(appName);

    if (appName === "notes") {
        const savedNotes = localStorage.getItem("serahNotes");

        if (savedNotes !== null) {
            document.getElementById("notesArea").value = savedNotes;
        }
    }
};


// CHANGE THEME

let purpleTheme = true;

function changeTheme() {
    const desktop = document.getElementById("desktop");

    if (purpleTheme) {
        desktop.style.background =
            "radial-gradient(circle at 70% 30%, #075985, transparent 40%), #061525";
    } else {
        desktop.style.background =
            "radial-gradient(circle at 75% 25%, #542d83, transparent 35%), #090817";
    }

    purpleTheme = !purpleTheme;
}


// RESTART SIMULATION

function restartSystem() {
    if (confirm("Restart SERAH OS?")) {
        location.reload();
    }
}

console.log("SERAH OS READY!");