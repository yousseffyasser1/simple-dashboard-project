import { Box, Grid, Typography, Card, CardContent } from "@mui/material";
// import { useTheme } from "@mui/material";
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
  Filler, // أضفنا Filler لعمل لون تحت الخط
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
  Legend,
  Filler
);

// ---------- الألوان الجديدة ----------
const colors = {
  primary: "rgba(79, 70, 229, 1)",   // Indigo
  success: "rgba(16, 185, 129, 1)",  // Emerald Green
  warning: "rgba(245, 158, 11, 1)",  // Amber
  info: "rgba(6, 182, 212, 1)",     // Cyan
  bgPrimary: "rgba(79, 70, 229, 0.1)",
};

const revenueCards = [
  { title: "Total Revenue", value: "$12,450", color: colors.primary },
  { title: "Estimated Earnings", value: "$1,240", color: colors.success },
  { title: "RPM", value: "$3.75", color: colors.warning },
  { title: "Monetized Views", value: "420K", color: colors.info },
];

function Revenue() {
  // const theme = useTheme();

  // 1. Revenue Over Time (Line Chart)
  const revenueLineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        fill: true, // تفعيل التظليل تحت الخط
        label: "Revenue ($)",
        data: [1200, 1800, 1500, 2200, 2600, 3100],
        borderColor: colors.primary,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, "rgba(79, 70, 229, 0.4)");
          gradient.addColorStop(1, "rgba(79, 70, 229, 0)");
          return gradient;
        },
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: colors.primary,
      },
    ],
  };

  // 2. Revenue Sources (Doughnut)
  const revenueSourcesData = {
    labels: ["Ads", "Memberships", "Super Chat", "Affiliates"],
    datasets: [
      {
        data: [65, 15, 10, 10],
        backgroundColor: [colors.primary, colors.success, colors.warning, colors.info],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  // 3. Revenue by Content (Bar)
  const contentRevenueData = {
    labels: ["Videos", "Live Streams", "Shorts"],
    datasets: [
      {
        label: "Revenue %",
        data: [70, 20, 10],
        backgroundColor: [colors.primary, colors.success, colors.info],
        borderRadius: 8, // حواف دائرية للأعمدة
        barThickness: 40,
      },
    ],
  };

  // Options لضبط شكل التولتيب والخطوط
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom", labels: { usePointStyle: true, padding: 20 } },
    },
    scales: {
      y: { grid: { display: false } },
      x: { grid: { display: false } },
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>Revenue Overview</Typography>

      {/* Overview Cards */}
      <Grid container spacing={2} mb={4}>
        {revenueCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ 
                borderRadius: 3, 
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                borderLeft: `5px solid ${card.color}` // إضافة خط ملون جانبي
            }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e293b" }}>
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Revenue Over Time */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, p: 1 }}>
            <CardContent>
              <Typography fontWeight="bold" mb={3}>Monthly Revenue Performance</Typography>
              <Box sx={{ height: 300 }}>
                <Line data={revenueLineData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Sources */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography fontWeight="bold" mb={3}>Revenue Sources</Typography>
              <Box sx={{ height: 250, display: 'flex', justifyContent: 'center' }}>
                <Doughnut data={revenueSourcesData} options={{ ...chartOptions, cutout: '70%' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue by Content */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography fontWeight="bold" mb={3}>Revenue by Content Type</Typography>
              <Box sx={{ height: 250 }}>
                <Bar data={contentRevenueData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Revenue;