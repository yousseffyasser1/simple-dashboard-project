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

const rows = [
  {
    thumbnail: "src/assets/Photo 1.avif",
    name: "How to Become a Frontend Developer in 2024",
    averageViewDuration: "2.25 (41.0%)",
    views: "32,500",
  },
  {
    thumbnail: "src/assets/Photo 1.avif",
    name: "React JS Tutorial for Beginners",
    averageViewDuration: "9.45 (30.5%)",
    views: "11,340",
  },
  {
    thumbnail: "src/assets/Photo 1.avif",
    name: "Learn JavaScript in 1 Hour",
    averageViewDuration: "3.10 (25.5%)",
    views: "8,750",
  },
  {
    thumbnail: "src/assets/Photo 1.avif",
    name: "CSS Flexbox Crash Course",
    averageViewDuration: "8.10 (15.5%)",
    views: "6,945",
  },
  {
    thumbnail: "src/assets/Photo 1.avif",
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
