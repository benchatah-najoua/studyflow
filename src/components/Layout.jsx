
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();

  function handleMenu() {
    if (window.innerWidth <= 900) {
      setMobileOpen(!mobileOpen);
    } else {
      setCollapsed(!collapsed);
    }
  }

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>

      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="main-area">

        <Navbar onMenu={handleMenu} />

        <main className="content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default Layout;
