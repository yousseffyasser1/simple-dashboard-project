import { Box, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";
import TabPanel from "../../components/TabPanel";
import { DataGrid } from "@mui/x-data-grid";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import { useTheme, useMediaQuery } from "@mui/material";

const columns = [
  {
    field: "thumbnail",
    headerName: "Video",
    minWidth: 500,
    flex: 4,
    renderCell: (params) => (
      <Box sx={styles.videoColumn}>
        <Box
          component="img"
          sx={styles.videoThumbnail}
          src={params.row.thumbnail}
        />
        <Box sx={styles.videoDetails}>
          <Typography sx={styles.videoTitle}>
            Must Know JavaScript Interview Questions | Part 1
          </Typography>
          {/* {params.row.title}  */}
          <Typography sx={styles.videoDescription}>
            In this you will Learn how to solve JS Interview Questions
          </Typography>
          {/* {params.row.meta} */}
        </Box>
      </Box>
    ),
  },
  {
    field: "visibility",
    headerName: "Visibility",
    minWidth: 170,
    flex: 2,
    renderCell: (params) => (
      <Box sx={styles.iconColumn}>
        <VisibilityOutlinedIcon />
        <Typography sx={styles.iconColumnText}>
          {params.row.visibility}
        </Typography>
      </Box>
    ),
  },
  {
    field: "monetization",
    headerName: "Monetization",
    minWidth: 170,
    flex: 2,
    renderCell: (params) => (
      <Box sx={styles.iconColumn}>
        <AttachMoneyOutlinedIcon />
        <Typography sx={styles.iconColumnText}>
          {params.row.monetization}
        </Typography>
      </Box>
    ),
  },
  {
    field: "views",
    headerName: "Views",
    minWidth: 170,
    flex: 2,
  },
  {
    field: "comments",
    headerName: "Comments",
    minWidth: 170,
    flex: 2,
  },
];

const videos = [
  {
    id: 1,
    thumbnail: "/src/assets/Photo 1.avif",
    visibility: "Public",
    monetization: "Enabled",
    views: 1200,
    comments: 30,
  },
  {
    id: 2,
    thumbnail: "/src/assets/photo-2.avif",
    visibility: "Private",
    monetization: "Disabled",
    views: 800,
    comments: 15,
  },
  {
    id: 3,
    thumbnail: "/src/assets/photo-5.avif",
    visibility: "Private",
    monetization: "Disabled",
    views: 550,
    comments: 12,
  },

  // Add more video data as needed
];
const lives = [
  {
    id: 1,
    thumbnail: "/src/assets/Photo 1.avif",
    visibility: "Public",
    monetization: "Enabled",
    views: 500,
    comments: 10,
  },
  {
    id: 2,
    thumbnail: "/src/assets/photo-2.avif",
    visibility: "Unlisted",
    monetization: "Disabled",
    views: 300,
    comments: 5,
  },
];
const posts = [
  {
    id: 1,
    thumbnail: "/src/assets/Photo 1.avif",
    visibility: "Public",
    monetization: "Enabled",
    views: 1500,
    comments: 25,
  },
  {
    id: 2,
    thumbnail: "/src/assets/photo-2.avif",
    visibility: "Private",
    monetization: "Disabled",
    views: 600,
    comments: 8,
  },
];
const playlists = [
  {
    id: 1,
    thumbnail: "/src/assets/Photo 1.avif",
    visibility: "Public",
    monetization: "Enabled",
    views: 2000,
    comments: 40,
  },
  {
    id: 2,
    thumbnail: "/src/assets/photo-2.avif",
    visibility: "Unlisted",
    monetization: "Disabled",
    views: 900,
    comments: 12,
  },
  {
    id: 3,
    thumbnail: "/src/assets/photo-2.avif",
    visibility: "Unlisted",
    monetization: "Disabled",
    views: 900,
    comments: 12,
  },
];

function Content() {
  const [value, setValue] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Typography sx={styles.pageTitle} variant="h5">
        Content
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="videos" id="tab-0" />
          <Tab label="lives" id="tab-1" />
          <Tab label="posts" id="tab-2" />
          <Tab label="playlists" id="tab-3" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <DataGrid
          rows={videos}
          columns={columns}
          autoHeight
          checkboxSelection={!isMobile}
          rowHeight={isMobile ? 70 : 100}
          sx={{
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center", // ✅ يخلي كل cells في الصف متساوية
            },
            "& .MuiDataGrid-columnHeaders": {
              display: isMobile ? "none" : "flex",
            },
          }}
        />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <DataGrid
          rows={lives}
          columns={columns}
          pageSize={25}
          rowsPerPageOptions={[25]}
          autoHeight
          checkboxSelection={!isMobile}
          rowHeight={isMobile ? 70 : 100}
          sx={{
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center", // ✅ يخلي كل cells في الصف متساوية
            },
            "& .MuiDataGrid-columnHeaders": {
              display: isMobile ? "none" : "flex",
            },
          }}
        />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <DataGrid
          rows={posts}
          columns={columns}
          pageSize={25}
          rowsPerPageOptions={[25]}
          autoHeight
          checkboxSelection={!isMobile}
          rowHeight={isMobile ? 70 : 100}
          sx={{
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center", // ✅ يخلي كل cells في الصف متساوية
            },
            "& .MuiDataGrid-columnHeaders": {
              display: isMobile ? "none" : "flex",
            },
          }}
        />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <DataGrid
          rows={playlists}
          columns={columns}
          pageSize={25}
          rowsPerPageOptions={[25]}
          autoHeight
          checkboxSelection={!isMobile}
          rowHeight={isMobile ? 70 : 100}
          sx={{
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center", // ✅ يخلي كل cells في الصف متساوية
            },
            "& .MuiDataGrid-columnHeaders": {
              display: isMobile ? "none" : "flex",
            },
          }}
        />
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
  videoColumn: {
    display: "flex",
    alignItems: "center", // ✅ الحل هنا
    gap: 3,
    flexDirection: {
      xs: "column",
      sm: "row",
    },
  },
  videoThumbnail: {
    width: {
      xs: "100%",
      sm: 120,
    },
    borderRadius: 1,
    // width: 120,
  },
  videoDetails: {
    fontSize: "0.8rem",
    maxWidth: {
      xs: 180,
      sm: 300,
      md: 420,
    },
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
    "&:hover": {
      textDecoration: "underline",
      cursor: "pointer",
    },
  },
  videoTitle: {
    fontSize: "0.8rem",
    maxWidth: {
      xs: 180,
      sm: 300,
      md: 420,
    },
    fontWeight: "bold",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
    "&:hover": {
      textDecoration: "underline",
      cursor: "pointer",
    },
  },
  videoDescription: {
    fontSize: "0.7rem",
    color: "neutral.normal",
    maxWidth: {
      xs: 180,
      sm: 300,
      md: 420,
    },
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
    // '&:hover': {
    //   textDecoration: 'underline',
    //   cursor: 'pointer',
    // },
  },
  iconColumn: {
    display: "flex",
    alignItems: "center",
    gap: 1,
  },
  iconColumnText: {
    ml: 1,
    fontSize: "0.9rem",
  },
};

export default Content;
