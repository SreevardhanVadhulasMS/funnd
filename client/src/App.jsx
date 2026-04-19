import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider } from "./ThemeContext";

import Home               from "./pages/Home";
import InvestorLogin      from "./pages/Investorlogin";
import StartupLogin       from "./pages/Startuplogin";
import VerifyEmailSent from "./pages/VerifyEmailSent";
import ForgotPassword     from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import InvestorDashboard  from "./pages/Investordashboard";
import InvestorProfile        from "./pages/Investorprofile";
import InvestorMatching       from "./pages/Investormatching";
import InvestorAdvisor        from "./pages/Investoradvisor";
import InvestorCostOptimizer  from "./pages/Investorcostoptimizer";
import InvestorTopPicks       from "./pages/Investortoppicks";
import InvestorTransactions   from "./pages/Investortransactions";
import StartupDashboard   from "./pages/StartupDashboard";

import StartupProfile        from "./pages/Startupprofile";
import StartupMatching       from "./pages/Startupmatching";
import StartupViability      from "./pages/Startupviability";
import StartupCostOptimizer  from "./pages/Startupcostoptimizer";
import StartupTopPicks       from "./pages/Startuptoppicks";
import StartupPitchCorrector from "./pages/Startuppitchcorrector";
import StartupTransactions   from "./pages/Startuptransactions";
import ProtectedRoute from "./components/ProtectedRoute";

/* Scroll to top on every route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Landing */}
          <Route path="/"                    element={<Home              />} />

          {/* Investor portal */}
          <Route path="/investor-login"      element={<InvestorLogin     />} />
          <Route path="/investor-forgot"     element={<ForgotPassword role="investor" />} />

          {/* Startup portal */}
          <Route path="/startup-login"       element={<StartupLogin      />} />
          <Route path="/startup-forgot"      element={<ForgotPassword role="startup"  />} />
          <Route path="/verify-email-sent" element={<VerifyEmailSent />} />
          <Route path="/reset-password" element={<ResetPassword />} />


          {/* Dashboards */}
          <Route
  path="/investor-dashboard"
  element={
    <ProtectedRoute roleRequired="investor">
      <InvestorDashboard />
    </ProtectedRoute>
  }
/>
<Route path="/investor-profile"          element={<InvestorProfile />} />
          <Route path="/investor-matching"         element={<InvestorMatching />} />
          <Route path="/investor-advisor"          element={<InvestorAdvisor />} />
          <Route path="/investor-cost-optimizer"   element={<InvestorCostOptimizer />} />
          <Route path="/investor-top-picks"        element={<InvestorTopPicks />} />
          <Route path="/investor-transactions"     element={<InvestorTransactions />} />
 

<Route
  path="/startup-dashboard"
  element={
    <ProtectedRoute roleRequired="startup">
      <StartupDashboard />
    </ProtectedRoute>
  }
/>
<Route path="/startup-profile"         element={<StartupProfile />} />
          <Route path="/startup-matching"        element={<StartupMatching />} />
          <Route path="/startup-viability"       element={<StartupViability />} />
          <Route path="/startup-cost-optimizer"  element={<StartupCostOptimizer />} />
          <Route path="/startup-top-picks"       element={<StartupTopPicks />} />
          <Route path="/startup-pitch-corrector" element={<StartupPitchCorrector />} />
          <Route path="/startup-transactions"    element={<StartupTransactions />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}