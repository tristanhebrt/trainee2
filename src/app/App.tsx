import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import Router and Routes
import { LandingPageComponent } from "../components/landing/landing-page";
import { DashboardComponent } from "../components/dash/dashboard";

function App() {
  return (
    <Router>  {/* Wrap your app with BrowserRouter */}
      <Routes>  {/* Define the routes */}
        <Route path="/" element={<LandingPageComponent />} />  {/* Route for Landing Page */}
        <Route path="/dashboard" element={<DashboardComponent />} />  {/* Route for Dashboard Page */}
        <Route path="*" element={<LandingPageComponent />} />      
      </Routes>
    </Router>
  );
}

export default App;
