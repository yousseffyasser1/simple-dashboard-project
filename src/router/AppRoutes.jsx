import Dashboard from "../containers/Dashboard/Dashboard";
import Content from "../containers/Content/Content";
import Analytics from "../containers/Analytics/Analytics";
import Customization from "../containers/Customization/Customization";
import { Routes, Route } from "react-router-dom";

function AppRoutes() {
  return (
    <Routes>
      {/* Define your routes here using <Route> components */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/content" element={<Content />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/customization" element={<Customization />} />
    </Routes>
  );
}

export default AppRoutes;
