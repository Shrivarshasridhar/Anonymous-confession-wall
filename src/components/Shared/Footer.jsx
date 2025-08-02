import React from "react";

const ACCENT = "#a21caf";
const FOOTER_BG = "#18181b";

const Footer = () => (
  <footer
    className="text-center py-3 mt-4"
    style={{
      background: FOOTER_BG,
      color: "#fff",
      borderTop: `2px solid ${ACCENT}`,
      fontWeight: 500,
      letterSpacing: 1,
      fontSize: 15,
    }}
  >
    &copy; {new Date().getFullYear()} AnonWall &mdash; Stay Anonymous
  </footer>
);

export default Footer;
