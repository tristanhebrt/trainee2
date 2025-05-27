import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPageComponent } from "../components/landing/landing-page";
import { DashboardPageComponent } from "../components/dash/dashboard-page";
import { PackagesPageComponent } from "../components/packages/packages-page";
import { AdminPageComponent } from "../components/admin/admin-page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPageComponent />} />
        <Route path="/dashboard" element={<DashboardPageComponent />} />
        <Route path="/packages-page" element={<PackagesPageComponent />} />
        <Route path="/admin-page" element={<AdminPageComponent />} />
        <Route path="*" element={<LandingPageComponent />} />      
      </Routes>
    </Router>
  );
}

export default App;
