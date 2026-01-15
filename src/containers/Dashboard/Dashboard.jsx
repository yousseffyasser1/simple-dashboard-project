import {
  Box,
  Card,
  Typography,
  CardContent,
  Avatar,
  Divider,
} from "@mui/material";
import LatestVideoCard from "../../components/LatestVideoCard";
import ColorText from "../../components/ColorText";
import PersonalPhoto from "../../assets/Personal Photo.jpg";
import PersonalPhoto2 from "../../assets/Personal Photo 3.jpg";
import ThumbnailVideo from "../../assets/video-thumbnail-2.png";
import PersonalPhoto3 from "../../assets/Personal Photo 4.jpg";
import PersonalPhoto4 from "../../assets/Personal Photo 1.jpg";
import ThumbnailVideo2 from "../../assets/video-thumbnail-4.png";
import ThumbnailVideo3 from "../../assets/video-thumbnail-1.avif";
import IdeaImage from "../../assets/idea-image.webp";
import AiThumb from "../../assets/AI Thumb Photo.avif";


function Dashboard() {
  return (
    <Box>
      <Typography sx={styles.pageTitle} variant="h5">
        Channel Dashboard
      </Typography>
      <Box sx={styles.columnsContainer}>
        <LatestVideoCard sx={styles.item} />
        <Card sx={styles.item}>
          <CardContent>
            <Typography variant="cardTitle">Latest Post</Typography>
            <Box sx={styles.postAuthorSection}>
              <Avatar
                sx={styles.avatar}
                alt="Channel Name"
                src={PersonalPhoto}
              />
              <Typography sx={styles.postMeta}>React With Youssef</Typography>
              <Typography sx={styles.postMeta}>May 22, 2024</Typography>
            </Box>
            <Typography variant="body2">
              Learn React.js from scratch! In this comprehensive tutorial, we
              cover everything you need to know to get started with React.js,
            </Typography>
            <Divider sx={styles.divider} />
            <Box sx={styles.postStats}>
              <Typography variant="body2">Likes</Typography>
              <Typography variant="body2">Comments</Typography>
              <Typography variant="h6">20</Typography>
              <Typography variant="h6">6</Typography>
            </Box>
            <Typography sx={styles.cardAction} variant="link">
              GO TO COMMUNITY TAB
            </Typography>
          </CardContent>
        </Card>
        <Card sx={styles.item}>
          <CardContent>
            <Typography variant="cardTitle">Channel Analytics</Typography>
            <Typography variant="h7">Current Subscribers</Typography>
            <Typography variant="h4">10,000</Typography>
            <Typography variant="h7">
              <ColorText color="green.main">+500</ColorText>
              <ColorText color="neutral.normal">in Last 20 Days</ColorText>
            </Typography>
            <Divider sx={styles.divider} />
            <Typography variant="h6">Summary</Typography>
            <Typography variant="h8">
              <ColorText color="neutral.normal">Last 28 Days</ColorText>
            </Typography>
            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">Views</Typography>
              <Typography variant="h7">660</Typography>
            </Box>
            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">Watch Time</Typography>
              <Typography variant="h7">60</Typography>
            </Box>
            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">Estimated Revenue</Typography>
              <Typography variant="h7">$670</Typography>
            </Box>
            <Divider sx={styles.divider} />
            <Typography variant="h6">Top Videos</Typography>
            <Typography variant="h8">
              <ColorText color="neutral.normal">
                Last 48 Hours . Views
              </ColorText>
            </Typography>

            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">
                How To Be a Software Developer in 2026
              </Typography>
              <Typography variant="h7">660</Typography>
            </Box>
            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">
                ReactJs Tutorial: How To use Hooks in React
              </Typography>
              <Typography variant="h7">860</Typography>
            </Box>
            <Box sx={styles.videoStatsRow}>
              <Typography variant="h7">
                Calls APIS in React Native: Practical Guide
              </Typography>
              <Typography variant="h7">540</Typography>
            </Box>
            <Typography sx={styles.cardAction} variant="link">
              Go To Video Analytics{" "}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={styles.item}>
          <CardContent>
            <Typography variant="cardTitle">Latest Comments</Typography>
            <Typography variant="h7">
              <ColorText color="neutral.normal">Channel Comments</ColorText>
            </Typography>
            <Box sx={styles.commentRow}>
              <Avatar
                sx={styles.avatar}
                src={PersonalPhoto2}
              />
              <Box>
                <Box sx={styles.commentDetailsSection}>
                  <Typography sx={styles.postMeta}>
                    React.JS With Youssef
                  </Typography>
                  <Typography sx={styles.postMeta}>3 Weeks Ago</Typography>
                </Box>
                <Typography sx={styles.commentText}>
                  Get Tips From Successful Developers to Boost Your Career! and
                  turn it into a business that earns you Money$ .
                </Typography>
              </Box>
              <Box
                component={"img"}
                sx={styles.videoThumbnail}
                src={ThumbnailVideo}
              />
            </Box>
            <Divider sx={styles.divider} />
            <Box sx={styles.commentRow}>
              <Avatar
                sx={styles.avatar}
                src={PersonalPhoto3}
              />
              <Box>
                <Box sx={styles.commentDetailsSection}>
                  <Typography sx={styles.postMeta}>
                    React.JS With Youssef
                  </Typography>
                  <Typography sx={styles.postMeta}>3 Weeks Ago</Typography>
                </Box>
                <Typography sx={styles.commentText}>
                  How To Build A Full-Stack Application Using React and Node.js
                  from Scratch!
                </Typography>
              </Box>
              <Box
                component={"img"}
                sx={styles.videoThumbnail}
                src={ThumbnailVideo2}
              />
            </Box>
            <Divider sx={styles.divider} />
            <Box sx={styles.commentRow}>
              <Avatar
                sx={styles.avatar}
                src={PersonalPhoto4}
              />
              <Box>
                <Box sx={styles.commentDetailsSection}>
                  <Typography sx={styles.postMeta}>
                    React.JS With Youssef
                  </Typography>
                  <Typography sx={styles.postMeta}>3 Weeks Ago</Typography>
                </Box>
                <Typography sx={styles.commentText}>
                  How To Learn React.js Fast and Effectively in 2024!
                </Typography>
              </Box>
              <Box
                component={"img"}
                sx={styles.videoThumbnail}
                src={ThumbnailVideo3}
              />
            </Box>
            <Typography sx={styles.cardAction} variant="link">
              VIEW MORE
            </Typography>
          </CardContent>
        </Card>
        <Card sx={styles.item}>
          <CardContent sx={styles.ideaContent}>
            <Box>
              <Typography variant="cardTitle">Ideas For You</Typography>
              <Typography sx={styles.ideasQuestions}>
                Ready To Get Business Savvy?{" "}
              </Typography>
              <Typography variant="h7">
                Explore Tips on Monetizing Your Channel and Growing Your
                Audience.
              </Typography>
              <Typography sx={styles.cardAction} variant="link">
                GET STARTED NOW
              </Typography>
            </Box>
            <Box
              component={"img"}
              sx={styles.ideaImage}
              src={IdeaImage}
            />
          </CardContent>
        </Card>
        <Card sx={styles.item}>
          <CardContent sx={styles.ideaContent}>
            <Box>
              <Typography variant="cardTitle">Creator Insider</Typography>
              <Box
                component={"img"}
                sx={styles.insiderImage}
                src={AiThumb}
              />
              <Typography sx={styles.ideasQuestions}>
                Ready To Boost Your Skills using AI ttols ?
              </Typography>
              <Typography variant="h7">
                Discover the Latest Features and Updates to Enhance Your Content
                Creation Journey.
              </Typography>
              <Typography sx={styles.cardAction} variant="link">
                WATCH ON YOUTUBE
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  pageTitle: {
    fontWeight: "bold",
    mb: 2,
  },
  columnsContainer: {
    columns: "280px 3",
    maxWidth: 1400,
    gap: "16px", // space between columns
  },
  item: {
    mb: 2,
  },
  postAuthorSection: {
    display: "flex",
    alignItems: "center",
    my: 3,
  },
  avatar: {
    width: "40px",
    height: "40px", // تغير حجم الصورة هنا
    mr: 2,
    // objectFit: "cover",
  },
  postMeta: {
    mr: 1,
    fontSize: "0.8rem",
    color: "neutral.normal",
    fontWeight: "bold",
  },
  divider: {
    my: 2,
  },
  postStats: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    my: 3,
  },
  cardAction: {
    fontWeight: "bold",
    mt: 2,
  },
  videoStatsRow: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
    "&:hover": {
      color: "primary.main",
      cursor: "pointer",
    },
  },
  commentRow: {
    display: "flex",
    alignItems: "flex-start",
    mb: 2,
    mt: 2,
    gap: 1,
    flexDirection: {
      xs: "column", // 📱 موبايل
      sm: "row", // 💻 ديسكتوب
    },
  },
  commentDetailsSection: {
    display: "flex",
    alignItems: "center",
    mb: 1,
  },
  commentText: {
    fontSize: "0.8rem",
    mt: 0.5,
    mr: 2,
    wordBreak: "break-word",
  },
  videoThumbnail: {
    width: {
      xs: "100%", // 📱 ياخد العرض كله
      sm: 80, // 💻 نفس الحجم الحالي
    },
    height: {
      xs: 120,
      sm: "auto",
    },
    ml: {
      xs: 0,
      sm: "auto",
    },
    mt: {
      xs: 1,
      sm: 0,
    },
    borderRadius: 2,
    objectFit: "cover",
  },
  ideaContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 2,
  },
  ideasQuestions: {
    fontWeight: "bold",
    mt: 1,
  },
  ideaImage: {
    width: "100%",
    borderRadius: 2,
    mt: 2,
  },
  insiderImage: {
    width: "100%",
    borderRadius: 2,
    mt: 1,
  },
};
export default Dashboard;
