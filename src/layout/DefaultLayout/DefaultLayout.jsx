// ----------------------------------Imports--------------------------------------
import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";

// --------------------------------------------------------------------------------

const DefaultLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, [pathname]); // Runs when route changes

  return (
    <div>
      <ErrorBoundary>
        {/* <Header /> */}
        <Outlet />
        {/* <Footer /> */}
      </ErrorBoundary>
    </div>
  );
};

export default DefaultLayout;
