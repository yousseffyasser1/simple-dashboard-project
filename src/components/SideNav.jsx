import { Avatar, Box, Typography, useTheme } from "@mui/material";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import DashboardIcon from "@mui/icons-material/Dashboard";
import StyleIcon from "@mui/icons-material/Style";
import SourceIcon from "@mui/icons-material/Source";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import { useProSidebar } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import PersonalPhoto from '../assets/Personal Photo 2.jpg';

function SideNave() {
  const { collapsed } = useProSidebar();

  const theme = useTheme();
  const location = useLocation();

  return (
    <Sidebar
      style={{
        height: "100%",
        top: "auto",
      }}
      breakPoint="md"
      backgroundColor={theme.palette.neutral.light}
    >
      <Box sx={styles.avatarContainer}>
        <Avatar
          sx={styles.avatar}
          alt="Channel Name"
          src={PersonalPhoto}
        />
        {!collapsed ? (
          <Typography variant="body2" sx={styles.yourChannel}>
            Your Channel
          </Typography>
        ) : null}
        {!collapsed ? (
          <Typography variant="overLine">React With Youssef</Typography>
        ) : null}
      </Box>
      <Menu menuItemStyles={{
        button: ({active}) => {
          return {
            backgroundColor: active? theme.palette.neutral.medium : undefined
          }
        }
      }}>
        <MenuItem active={location.pathname === "/Dashboard"} component={<Link to="/Dashboard"/>} icon={<DashboardIcon />}>
          <Typography variant="body2" color="inherit">
            Dashboard
          </Typography>
        </MenuItem>
        <MenuItem active={location.pathname === "/content"} component={<Link to="/content"/>} icon={<SourceIcon />}>
          <Typography variant="body2" color="inherit">
            Content
          </Typography>
        </MenuItem>
        <MenuItem active={location.pathname === "/analytics"} component={<Link to="/analytics"/>} icon={<AnalyticsIcon />}>
          <Typography variant="body2" color="inherit">
            Analytics
          </Typography>
        </MenuItem>
        <MenuItem active={location.pathname === "/customization"} component={<Link to="/customization"/>} icon={<StyleIcon />}>
          <Typography variant="body2" color="inherit">
            Customization 
          </Typography>
        </MenuItem>
      </Menu>
    </Sidebar>
  );
}

/** @type {import("@mui/material").SxProps} */
const styles = {
  avatarContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    my: 5,
  },
  avatar: {
    width: "40%",
    height: "auto",
  },
  yourChannel: {
    mt: 1,
  },
};

export default SideNave;
