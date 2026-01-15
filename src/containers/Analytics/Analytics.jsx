import { Box, Divider, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";
import TabPanel from "../../components/TabPanel";
import OverviewChart from "./OverviewChart";
import TopVideosList from "./TopVideosList";
import RealtimeChart from "./RealtimeChart";
import LatestVideoCard from "../../components/LatestVideoCard";
import Audience from "./Audience";
import Revenue from "./Revenue";



function Analytics() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Typography sx={styles.pageTitle} variant="h5">
        Analytics
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Overview" id="tab-0" />
          <Tab label="Content" id="tab-1" />
          <Tab label="Audience" id="tab-2" />
          <Tab label="Revenue" id="tab-3" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Box sx={styles.overviewContainer}>
          <Box sx={styles.statsContainer}>
            <Typography variant="h5">
              Your Channel got 26,850 views in the last 45 Days
            </Typography>
            <OverviewChart />
            <Divider sx={styles.divider}/>
            <TopVideosList />
          </Box>
          <Box>
            <RealtimeChart />
            <LatestVideoCard />
          </Box>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box>
          <Box>
            <TopVideosList />
          </Box>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Box>
          <Box>
            <Audience />
          </Box>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Box>
          <Box>
            <Revenue />
          </Box>
        </Box>
      </TabPanel>
    </Box>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  pageTitle: {
    fontWeight: "bold",
    mb: 2,
  },
  overviewContainer: {
    display: 'grid',
    gridTemplateColumns: {'md': '1fr', 'lg': '1fr 300px'},
    gap:2,
    justifyContent: 'center',
  },
  statsContainer: {
    bgcolor: 'neutral.light',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    p:1,
  },
  divider:{
    my:4,
  },
};

export default Analytics;
