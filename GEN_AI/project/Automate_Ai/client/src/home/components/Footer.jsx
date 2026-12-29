import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} AutomateAi. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hover:text-foreground transition-colors">
            Login
          </Link>
          <Link
            to="/register"
            className="hover:text-foreground transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;