import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  BarElement,
  // elements,
} from "chart.js";

import { faker } from "@faker-js/faker";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  BarElement
);

export const mainChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      position: "right",
      ticks: {
        maxTicksLimit: 6,
      },
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        maxTicksLimit: 3,
        align: "inner",
      },
    },
  },
  point: false,
  elements: {
    point: {
      pointStyle: false,
    },
    line: {
      borderColor: "rgb(95, 158, 199)",
      fill: true,
      borderWidth: 1.5,
    },
  },
};

const days = [
  "May 1, 2025",
  "May 4, 2025",
  "May 6, 2025",
  "May 8, 2025",
  "May 15, 2025",
  "May 22, 2025",
  "May 29, 2025",
  "Jun 1, 2025",
  "Jun 5, 2025",
  "Jun 10, 2025",
  "Jun 15, 2025",
  "Jun 20, 2025",
  "Jun 25, 2025",
  "Jun 28, 2025",
  "Jun 30, 2025",
];

export const getMainChartData = () => {
  return {
    labels: days,
    datasets: [
      {
        label: "Value",
        data: days.map(() => faker.number.int({ min: 200, max: 2000 })),
        backgroundColor: "rgba(161, 207, 237, 0.5)",
        animation: false,
      },
    ],
  };
};

const realtimeChartLabels = [
  "-48h",
  "-46h",
  "-45h",
  "-44h",
  "-43h",
  "-42h",
  "-41h",
  "-40h",
  "-39h",
  "-38h",
  "-37h",
  "-36h",
  "-35h",
  "-34h",
  "-33h",
  "-32h",
  "-31h",
  "-30h",
  "-29h",
  "-28h",
  "-27h",
  "-26h",
  "-25h",
  "-24h",
  "-23h",
  "-22h",
  "-21h",
  "-20h",
  "-19h",
  "-18h",
  "-17h",
  "-16h",
  "-15h",
  "-14h",
  "-13h",
  "-12h",
  "-11h",
  "-10h",
  "-9h",
  "-8h",
  "-7h",
  "-6h",
  "-5h",
  "-4h",
  "-3h",
  "-2h",
  "-1h",
  "Now",
];

export const realtimeCharData = {
  labels: realtimeChartLabels,
  datasets: [
    {
      label: "Views",
      data: realtimeChartLabels.map(() =>
        faker.number.int({ min: 30, max: 90 })
      ),
      backgroundColor: "rgb(95, 158, 199)",
    },
  ],
};

export const realtimeChartOptions = {
  labels: realtimeChartLabels,
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      display: false,
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        callback: (label, index) =>
          index === 0 || index === 47 ? realtimeChartLabels[index] : null,
        autoSkip: false,
        align: "inner",
      },
    },
  },
};
