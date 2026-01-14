import { Box, Grid, Typography, Paper } from "@mui/material";

function Audience() {
  return (
    <Box>
      <Typography variant="h5" sx={styles.pageTitle}>
        Audience
      </Typography>

      <Grid container spacing={2}>
        {/* Total Subscribers */}
        <Grid item xs={12} md={4}>
          <Paper sx={styles.card}>
            <Typography sx={styles.cardTitle}>
              Subscribers
            </Typography>
            <Typography sx={styles.cardSubtitle}>
              Total subscribers
            </Typography>

            <Typography sx={styles.statValue}>
              12,450
            </Typography>
            <Typography sx={styles.statPositive}>
              +4.2% this month
            </Typography>
          </Paper>
        </Grid>

        {/* Watch Time */}
        <Grid item xs={12} md={4}>
          <Paper sx={styles.card}>
            <Typography sx={styles.cardTitle}>
              Watch Time
            </Typography>
            <Typography sx={styles.cardSubtitle}>
              Last 28 days
            </Typography>

            <Typography sx={styles.statValue}>
              1,320 hrs
            </Typography>
            <Typography sx={styles.statPositive}>
              +2.1%
            </Typography>
          </Paper>
        </Grid>

        {/* Average Age */}
        <Grid item xs={12} md={4}>
          <Paper sx={styles.card}>
            <Typography sx={styles.cardTitle}>
              Average Age
            </Typography>
            <Typography sx={styles.cardSubtitle}>
              Audience age
            </Typography>

            <Typography sx={styles.statValue}>
              24.6
            </Typography>
          </Paper>
        </Grid>

        {/* Top Countries */}
        <Grid item xs={12} md={6}>
          <Paper sx={styles.card}>
            <Typography sx={styles.cardTitle}>
              Top Countries
            </Typography>

            <Box sx={{ mt: 2 }}>
              {[
                { name: "Egypt", value: "42%" },
                { name: "Saudi Arabia", value: "18%" },
                { name: "UAE", value: "12%" },
                { name: "Jordan", value: "8%" },
              ].map((item) => (
                <Box key={item.name} sx={styles.listItem}>
                  <Typography sx={styles.countryName}>
                    {item.name}
                  </Typography>
                  <Typography sx={styles.countryValue}>
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Audience Type */}
        <Grid item xs={12} md={6}>
          <Paper sx={styles.card}>
            <Typography sx={styles.cardTitle}>
              Audience Type
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Box sx={styles.listItem}>
                <Typography>Returning viewers</Typography>
                <Typography fontWeight="bold">68%</Typography>
              </Box>
              <Box sx={styles.listItem}>
                <Typography>New viewers</Typography>
                <Typography fontWeight="bold">32%</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}


/** @type {import("@mui/material").SxProps} */
const styles = {
  pageTitle: {
    fontWeight: "bold",
    mb: 3,
  },

  card: {
    p: 2,
    borderRadius: 2,
    backgroundColor: "neutral.light",
    border: "1px solid",
    borderColor: "neutral.medium",
    height: "100%",
  },

  cardTitle: {
    typography: "cardTitle",
    mb: 1,
  },

  cardSubtitle: {
    typography: "h7",
    color: "neutral.normal",
    mb: 2,
  },

  statValue: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "primary.main",
  },

  statPositive: {
    fontSize: "0.8rem",
    color: "green.main",
    mt: 0.5,
  },

  statNegative: {
    fontSize: "0.8rem",
    color: "error.main",
    mt: 0.5,
  },

  chartWrapper: {
    mt: 2,
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    py: 0.8,
    borderBottom: "1px solid",
    borderColor: "neutral.medium",
    "&:last-child": {
      borderBottom: "none",
    },
  },

  countryName: {
    typography: "h7",
  },

  countryValue: {
    typography: "h7",
    fontWeight: "bold",
  },
};


export default Audience;
