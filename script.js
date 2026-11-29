```javascript
// Electronic Component Testing Data

const samples = [
[1,5.0,1.2,32,"Pass"],
[2,5.1,1.3,35,"Pass"],
[3,4.9,1.1,34,"Pass"],
[4,5.2,1.4,38,"Pass"],
[5,5.0,1.2,36,"Pass"],
[6,5.4,1.8,55,"Fail"],
[7,5.1,1.3,37,"Pass"],
[8,4.8,1.1,33,"Pass"],
[9,5.5,1.9,58,"Fail"],
[10,5.0,1.2,35,"Pass"],
[11,5.2,1.3,39,"Pass"],
[12,5.3,1.7,52,"Fail"],
[13,4.9,1.2,34,"Pass"],
[14,5.0,1.3,36,"Pass"],
[15,5.4,1.8,56,"Fail"]
];

// Display Table

const tbody = document.getElementById("tableData");

samples.forEach(s => {
    tbody.innerHTML += `
    <tr>
        <td>${s[0]}</td>
        <td>${s[1]}</td>
        <td>${s[2]}</td>
        <td>${s[3]}</td>
        <td class="${s[4].toLowerCase()}">${s[4]}</td>
    </tr>`;
});

// Pass and Fail Chart

new Chart(document.getElementById("pieChart"), {
    type: "doughnut",
    data: {
        labels: ["Passed", "Failed"],
        datasets: [{
            data: [92, 8],
            backgroundColor: ["#36c98f", "#f15b70"],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true
    }
});

// Quality Performance Chart

new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Voltage", "Current", "Temperature", "Overall"],
        datasets: [{
            label: "Quality Score (%)",
            data: [96, 94, 88, 92],
            backgroundColor: [
                "#7952d5",
                "#28a9cf",
                "#f6a43a",
                "#32bb89"
            ],
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

// Temperature Trend Chart

new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: samples.map(s => "S" + s[0]),
        datasets: [{
            label: "Temperature (°C)",
            data: samples.map(s => s[3]),
            borderColor: "#9252cf",
            backgroundColor: "#e5d5ff",
            fill: true,
            tension: 0.4,
            pointRadius: 5
        }]
    },
    options: {
        responsive: true
    }
});

// Defect Distribution Chart

new Chart(document.getElementById("defectChart"), {
    type: "pie",
    data: {
        labels: [
            "High Temperature",
            "Voltage Variation",
            "Current Variation"
        ],
        datasets: [{
            data: [4, 2, 2],
            backgroundColor: [
                "#f15b70",
                "#f6a43a",
                "#7952d5"
            ],
            borderWidth: 2,
            borderColor: "#ffffff"
        }]
    },
    options: {
        responsive: true
    }
});

```
