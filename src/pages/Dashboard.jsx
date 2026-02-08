// src/pages/Dashboard.jsx
import React from "react";
import Header from "../Components/Header/Header.jsx";
import Footer from "../Components/Footer/Footer.jsx";

function Dashboard({ children, popularRef, categoryRef, footerRef }) {
  return (
    <div className="main-content">
      <Header
        popularRef={popularRef}
        categoryRef={categoryRef}
        footerRef={footerRef}
      />

      <main>{children}</main>

      <Footer ref={footerRef} />
    </div>
  );
}

export default Dashboard;
