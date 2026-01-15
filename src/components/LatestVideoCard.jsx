import { Card, CardContent, Typography, Box } from "@mui/material";
import Thumbnail from "../assets/thumbnail.jpg";

function LatestVideoCard(props) {
  return (
    <Card {...props}>
      <CardContent>
        <Typography variant="cardTitle">Latest Video Performance</Typography>
        <Box sx={styles.latestVideoContainer}>
          <Box
            sx={styles.latestVideoThumbnail}
            component="img"
            src={Thumbnail}
          />
          <Typography sx={styles.latestVideoTitle}>
            React.JS Tutorial
          </Typography>
        </Box>
        <Typography variant="h7" sx={styles.latestVideoTimeLabel}>
          First 6 Hours:
        </Typography>
        <Box sx={styles.latestVideoStatsRow}>
          <Typography variant="h7 ">Views</Typography>
          <Typography variant="h7"> 567</Typography>
        </Box>
        <Box sx={styles.latestVideoStatsRow}>
          <Typography variant="h7 ">Watch Time</Typography>
          <Typography variant="h7"> 50</Typography>
        </Box>
        <Box sx={styles.latestVideoStatsRow}>
          <Typography variant="h7 ">Likes</Typography>
          <Typography variant="h7"> 567</Typography>
        </Box>
        <Typography sx={styles.cardAction} variant="link">
          GO TO VIDEO ANALYTICS
        </Typography>
        <Typography sx={styles.cardAction} variant="link">
          SEE COMMENTS(23)
        </Typography>
      </CardContent>
    </Card>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  latestVideoContainer: {
    width: "100%",
    position: "relative",
  },
  latestVideoThumbnail: {
    width: "100%",
    mt: 1,
    filter: "brightness(20%)",
    display: "block",
  },
  latestVideoTitle: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    color: "neutral.light",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "1rem",
    mb: 2,
  },
  latestVideoTimeLabel: {
    color: "neutral.normal",
    mt: 2,
    fontWeight: "bold",
  },
  latestVideoStatsRow: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  },
  cardAction: {
    mt: 2,
  }
};

export default LatestVideoCard;
