```javascript
// SIMULATED ELECTRONIC TEST DATA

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

// DISPLAY TABLE

const tbody = document.getElementById("tableData");

samples.forEach(s => {

    tbody.innerHTML += `
    <tr>
        <td>#${String(s[0]).padStart(3,"0")}</td>
        <td>${s[1]} V</td>
        <td>${s[2]} A</td>
        <td>${s[3]} °C</td>
        <td class="${s[4].toLowerCase()}">
            ${s[4] === "Pass" ? "● PASS" : "● FAIL"}
        </td>
    </tr>`;

});

// CHART DEFAULTS

Chart.defaults.color = "#b8bad1";
Chart.defaults.font.family = "Poppins";

// QUALITY DISTRIBUTION

new Chart(document.getElementById("qualityChart"), {
    type: "doughnut",

    data: {
        labels: ["Passed", "Failed"],

        datasets: [{
            data: [92,8],

            backgroundColor: [
                "#36d6b0",
                "#ff6392"
            ],

            borderWidth: 0,
            hoverOffset: 12
        }]
    },

    options: {
        responsive: true,
        cutout: "72%",

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

// PERFORMANCE ANALYSIS

new Chart(document.getElementById("performanceChart"), {
    type: "bar",

    data: {
        labels: [
            "Voltage",
            "Current",
            "Temperature",
            "Overall"
        ],

        datasets: [{
            label: "Quality Score (%)",

            data: [96,94,88,92],

            backgroundColor: [
                "#a879ff",
                "#42c9ed",
                "#ffb45e",
                "#48dfb2"
            ],

            borderRadius: 8
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

// TEMPERATURE TREND

new Chart(document.getElementById("temperatureChart"), {
    type: "line",

    data: {
        labels: samples.map(s => "S" + s[0]),

        datasets: [{
            label: "Temperature °C",

            data: samples.map(s => s[3]),

            borderColor: "#bd83ff",
            backgroundColor: "#bd83ff25",

            fill: true,
            tension: 0.4,

            pointBackgroundColor: "#f5a4ff",
            pointRadius: 4
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

// DEFECT CLASSIFICATION

new Chart(document.getElementById("defectChart"), {
    type: "polarArea",

    data: {
        labels: [
            "High Temperature",
            "Voltage Variation",
            "Current Variation"
        ],

        datasets: [{
            data: [4,2,2],

            backgroundColor: [
                "#ff6392",
                "#a879ff",
                "#42c9ed"
            ],

            borderWidth: 1,
            borderColor: "#171b32"
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

```
