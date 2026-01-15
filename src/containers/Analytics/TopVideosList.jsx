import {
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";
import ThumbVd1 from "../../assets/Photo 1.avif";
import ThumbVd2 from "../../assets/photo-2.avif";
import ThumbVd3 from "../../assets/photo-5.avif";

const rows = [
  {
    thumbnail: ThumbVd1,
    name: "How to Become a Frontend Developer in 2024",
    averageViewDuration: "2.25 (41.0%)",
    views: "32,500",
  },
  {
    thumbnail: ThumbVd2,
    name: "React JS Tutorial for Beginners",
    averageViewDuration: "9.45 (30.5%)",
    views: "11,340",
  },
  {
    thumbnail: ThumbVd3,
    name: "Learn JavaScript in 1 Hour",
    averageViewDuration: "3.10 (25.5%)",
    views: "8,750",
  },
  {
    thumbnail: ThumbVd1,
    name: "CSS Flexbox Crash Course",
    averageViewDuration: "8.10 (15.5%)",
    views: "6,945",
  },
  {
    thumbnail: ThumbVd2,
    name: "React Js Crash Course for Beginners",
    averageViewDuration: "5.20 (14.2%)",
    views: "3,400",
  },
];

function TopVideosList() {
  return (
    <Box sx={styles.container}>
      <Typography variant="h6">Your Top Content in This Period</Typography>
      <TableContainer sx={styles.tableContainer} component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Content</TableCell>
              <TableCell align="right">Average View Duration</TableCell>
              <TableCell align="right">Views</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.name}>
                <TableCell component="th" sx={styles.contentCell}>
                  <Box
                    sx={styles.videoThumbnail}
                    component="img"
                    src={row.thumbnail}
                  />
                  {row.name}
                </TableCell>
                <TableCell align="right">{row.averageViewDuration}</TableCell>
                <TableCell align="right">{row.views}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  container: {
    mt: 4,
    width: '100%',
    textAlign: 'center',
  },
  tableContainer: {
    mt: 8,
  },
  contentCell: {
    display: "flex",
    alignItems: "center",
  },
  videoThumbnail: {
    width: '100%',
    maxWidth: 100,
    mr: 1,
  },
};

export default TopVideosList;
