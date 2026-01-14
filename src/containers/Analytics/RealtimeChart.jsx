import { Box, Card, Typography,CardContent, Divider } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import ColorText from "../../components/ColorText";
import { realtimeCharData, realtimeChartOptions } from "./ChartConfigs";
import { Bar } from "react-chartjs-2";

function RealtimeChart() {
  return (
    <Card sx={styles.realtimeStatsCard}>
      <CardContent>
        <Box>
          <Typography variant="cardTitle">Realtime</Typography>
          <Box sx={styles.updateLiveRow}>
            <CircleIcon sx={styles.dotIcon} />
            <Typography variant="h7">
              <ColorText color="neutral.normal">
                Updating Live
              </ColorText>
            </Typography>
          </Box>
          <Divider sx={styles.divider} />
          <Typography sx={styles.valueText}>10,000</Typography>
          <Typography variant="h7">
              <ColorText color="neutral.normal">
                Subscribers 
              </ColorText>
            </Typography>
          <Divider sx={styles.divider} />
          <Typography sx={styles.valueText}>1,786</Typography>
          <Typography variant="h7">
              <ColorText color="neutral.normal">
                Views Last 48 Hours
              </ColorText>
            </Typography>
            <Box sx={styles.realtimeChart}>
            <Bar options={realtimeChartOptions} data={realtimeCharData} />
            </Box>
            <Typography variant="link">See More</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  realtimeStatsCard: {
    mb:2,
  },
  updateLiveRow: {
    display: "flex",
    alignItems: "center",
  },
  dotIcon: {
    width: 10,
    color: 'primary.normal',
    mr: 1,
  },
  divider: {
    my: 2,
  },
  valueText: {
    fontSize: '1.3rem',
    fontWeight: '400',
  },
  realtimeChart: {
    height: 70,
    mt: 4,
  },
};

export default RealtimeChart;
