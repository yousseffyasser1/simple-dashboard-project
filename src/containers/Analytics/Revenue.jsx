import { Box, Grid, Typography, Card, CardContent } from "@mui/material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

// ---------- Overview Cards ----------
const revenueCards = [
  { title: "Total Revenue", value: "$12,450" },
  { title: "Estimated Earnings", value: "$1,240" },
  { title: "RPM", value: "$3.75" },
  { title: "Monetized Views", value: "420K" },
];

// ---------- Charts Data ----------

// Revenue over time
const revenueLineData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue ($)",
      data: [1200, 1800, 1500, 2200, 2600, 3100],
      tension: 0.4,
    },
  ],
};

// Revenue sources
const revenueSourcesData = {
  labels: ["Ads", "Memberships", "Super Chat", "Affiliates"],
  datasets: [
    {
      data: [65, 15, 10, 10],
    },
  ],
};

// Revenue by content type
const contentRevenueData = {
  labels: ["Videos", "Live Streams", "Shorts"],
  datasets: [
    {
      label: "Revenue %",
      data: [70, 20, 10],
    },
  ],
};

function Revenue() {
  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Revenue
      </Typography>

      {/* Overview Cards */}
      <Grid container spacing={2} mb={3}>
        {revenueCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {card.title}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Revenue Over Time */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Revenue Over Time
              </Typography>
              <Line data={revenueLineData} />
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Sources */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Revenue Sources
              </Typography>
              <Doughnut data={revenueSourcesData} />
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue by Content */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Revenue by Content Type
              </Typography>
              <Bar data={contentRevenueData} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Revenue;
