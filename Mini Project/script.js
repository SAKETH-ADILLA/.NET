let features = JSON.parse(localStorage.getItem("features")) || [
    { name: "Dark Mode", enabled: true },
    { name: "Beta Testing", enabled: false },
    { name: "New Dashboard", enabled: false },
    { name: "Advanced Analytics", enabled: true }
];

let activityLog = JSON.parse(localStorage.getItem("activityLog")) || [];

const featureTableBody = document.getElementById("featureTableBody");
const messageBox = document.querySelector(".message");
const activityList = document.getElementById("activityList");

renderFeatures();
renderActivity();

function renderFeatures() {
    if (!featureTableBody) return;

    featureTableBody.innerHTML = "";

    features.forEach((feature, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${feature.name}</td>
            <td>
                <span class="${feature.enabled ? "status-on" : "status-off"}">
                    ${feature.enabled ? "ON" : "OFF"}
                </span>
            </td>
            <td>
                <button onclick="toggleFeature(${index})">
                    Toggle
                </button>
            </td>
        `;

        featureTableBody.appendChild(row);
    });

    saveData();
}

function toggleFeature(index) {
    features[index].enabled = !features[index].enabled;

    const status = features[index].enabled ? "enabled" : "disabled";
    const logMessage = `Feature "${features[index].name}" ${status}`;

    activityLog.unshift({
        message: logMessage,
        time: new Date().toLocaleString()
    });

    showMessage(logMessage);
    renderFeatures();
    renderActivity();
}

function showMessage(text) {
    if (!messageBox) return;

    messageBox.textContent = text;
    messageBox.style.display = "block";

    setTimeout(() => {
        messageBox.style.display = "none";
    }, 3000);
}

function renderActivity() {
    if (!activityList) return;

    activityList.innerHTML = "";

    activityLog.slice(0, 5).forEach(log => {
        const li = document.createElement("li");
        li.textContent = `${log.message} (${log.time})`;
        activityList.appendChild(li);
    });

    saveData();
}

function saveData() {
    localStorage.setItem("features", JSON.stringify(features));
    localStorage.setItem("activityLog", JSON.stringify(activityLog));
}

const totalFeaturesEl = document.getElementById("totalFeatures");
const activeFeaturesEl = document.getElementById("activeFeatures");
const inactiveFeaturesEl = document.getElementById("inactiveFeatures");

if (totalFeaturesEl && activeFeaturesEl && inactiveFeaturesEl) {
    updateDashboardStats();
}

function updateDashboardStats() {
    const activeCount = features.filter(f => f.enabled).length;
    const inactiveCount = features.length - activeCount;

    totalFeaturesEl.textContent = features.length;
    activeFeaturesEl.textContent = activeCount;
    inactiveFeaturesEl.textContent = inactiveCount;
}
