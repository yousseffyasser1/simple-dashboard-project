import { useState } from "react";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import TabPanel from "../../components/TabPanel";
import ColorText from "../../components/ColorText";
import SlowMotionVideoIcon from "@mui/icons-material/SlowMotionVideo";
import MovieFilterRoundedIcon from "@mui/icons-material/MovieFilterRounded";

function Customization() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Typography sx={styles.pageTitle} variant="h5">
        Customization
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Layouts" id="tab-0" />
          <Tab label="Branding" id="tab-1" />
          <Tab label="Basic Info" id="tab-2" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Typography variant="h6">Video Spotlight</Typography>
        <Typography variant="h7">
          <ColorText color="neutral.normal">
            Add A Video To The Top of Your Channl Homepage
          </ColorText>
        </Typography>
        <Box sx={styles.rowContainer}>
          <SlowMotionVideoIcon sx={styles.rowIcon} />
          <Box sx={styles.secondColumn}>
            <Typography variant="h6">
              Channel Trailer For People Who Haven't Subscribed
            </Typography>
            <Typography variant="h7">
              <ColorText color="neutral.normal">
                Share a Preview of Your Channel to Encourage Subscriptions
              </ColorText>
            </Typography>
          </Box>
          <Typography sx={styles.rowLink} variant="link">Add</Typography>
        </Box>
        <Box sx={styles.rowContainer}>
          <MovieFilterRoundedIcon sx={styles.rowIcon} />
          <Box sx={styles.secondColumn}>
            <Typography variant="h6">
              Fetured Video For Returning Subscribers
            </Typography>
            <Typography variant="h7">
              <ColorText color="neutral.normal">
                Highlight a Video for Your Subscribers to watch. When They Visit Your Channel and this Video is No Longer Available, the Most Recent Upload Will be Shown Instead.
              </ColorText>
            </Typography>
          </Box>
          <Typography sx={styles.rowLink} variant="link">Add</Typography>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Typography variant="h4">Nothing Yet </Typography>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Typography variant="h4">Nothing Yet </Typography>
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
  rowContainer: {
    width: '100%',
    maxWidth: 900,
    border: 1,
    borderColor: 'neutral.medium',
    borderRadius: 1,
    mt: 2,
    p: 2,
    display: 'flex',
    alignItems: 'flex-start',
  },
  rowIcon: {
    fontSize: 40,
    color: 'neutral.dark',
  },
  secondColumn: {
    ml:1,
    // flexGrow: 1,
  },
  rowLink: {
    ml: 'auto',
  },
};

export default Customization;
