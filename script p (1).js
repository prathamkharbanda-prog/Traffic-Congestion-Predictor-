
let map = L.map('map').setView([28.6139, 77.2090], 12); 

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Area Data
const trafficData = {
    city1: {
        name: "City Center",
        coords: [28.6139, 77.2090],
        levels: [30, 60, 90, 80, 70]
    },
    city2: {
        name: "Highway",
        coords: [28.7041, 77.1025],
        levels: [50, 70, 95, 85, 60]
    },
    city3: {
        name: "Residential",
        coords: [28.5355, 77.3910],
        levels: [20, 40, 50, 45, 30]
    }
};

let chart;

function updateTraffic() {
    let area = document.getElementById("areaSelect").value;
    let data = trafficData[area];

    
    map.setView(data.coords, 13);

    L.marker(data.coords).addTo(map)
        .bindPopup(data.name)
        .openPopup();


    let avg = data.levels.reduce((a, b) => a + b) / data.levels.length;

    let status = document.getElementById("trafficStatus");

    status.className = "";

    if (avg < 40) {
        status.innerText = "Traffic: Low";
        status.classList.add("low");
    } else if (avg < 70) {
        status.innerText = "Traffic: Medium";
        status.classList.add("medium");
    } else {
        status.innerText = "Traffic: High";
        status.classList.add("high");
    }

    updateChart(data.levels);
}

function updateChart(levels) {
    let ctx = document.getElementById("trafficChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['8AM', '10AM', '1PM', '4PM', '7PM'],
            datasets: [{
                label: 'Traffic Level',
                data: levels,
                fill: false,
                tension: 0.3
            }]
        }
    });
}


updateTraffic();