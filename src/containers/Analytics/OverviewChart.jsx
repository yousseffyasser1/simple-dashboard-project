import { Box } from "@mui/material";
import { forwardRef, useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import AnalyticsTabHead from "./AnalyticsTabHead";
import ArrowDropDownCircleSharpIcon from "@mui/icons-material/ArrowDropDownCircleSharp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {Line} from "react-chartjs-2"; 
import TabPanel from "../../components/TabPanel";
import { mainChartOptions, getMainChartData } from "./ChartConfigs";


const ArrowDropDownCircleSharp = ArrowDropDownCircleSharpIcon;

const viewTabHead = forwardRef((props, ref) => (
  <AnalyticsTabHead
    {...props}
    title="Views"
    value="26.8K"
    icon={<ArrowDropDownCircleSharp />}
    subtitle="in last 45 days"
  />
));
const WatchTimeTabHead = forwardRef((props, ref) => (
  <AnalyticsTabHead
    {...props}
    title="Watch Time"
    value="750"
    icon={<ArrowDropDownCircleSharp color="green" sx={{transform:"rotate(180deg)"}} />}
    subtitle="28 more than usual"
  />
));
const SubscribersTabHead = forwardRef((props, ref) => (
  <AnalyticsTabHead
    {...props}
    title="Subscribers"
    value="+160"
    icon={<CheckCircleIcon color="green" />}
    subtitle="about the same as usual"
  />
));
const RevenueTabHead = forwardRef((props, ref) => (
  <AnalyticsTabHead
    {...props}
    title="Revenue"
    value="$111.2K"
    icon={<ArrowDropDownCircleSharp color="green" sx={{transform:"rotate(180deg)"}} />}
    subtitle="80 more than usual"
  />
));

function OverviewChart() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={styles.container}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab component={viewTabHead} id="tab-0" />
        <Tab component={WatchTimeTabHead} id="tab-1" />
        <Tab component={SubscribersTabHead} id="tab-2" />
        <Tab component={RevenueTabHead} id="tab-3" />
      </Tabs>
      <TabPanel value={value} index={0}>
        <Box sx={styles.mainChart}>
          <Line options={mainChartOptions} data={getMainChartData()}></Line>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box sx={styles.mainChart}>
          <Line options={mainChartOptions} data={getMainChartData()}></Line>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Box sx={styles.mainChart}>
          <Line options={mainChartOptions} data={getMainChartData()}></Line>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Box sx={styles.mainChart}>
          <Line options={mainChartOptions} data={getMainChartData()}></Line>
        </Box>
      </TabPanel>
    </Box>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  container: {
    width: "100%",
    mt: 4,
  },
  mainChart: {
    height: 250,
    border: 1,
    borderColor: "neutral.medium",
    borderRadius: 1,
    pt: 4,
    borderTop: "none",
  },
};

export default OverviewChart;
