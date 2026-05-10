// Footer component with copyright and social links
import React from "react";
import { FaXTwitter, FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 text-base-content mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-lg font-bold mb-2">🚢 ImportHub</h3>
            <p className="text-sm opacity-75">
              Your global marketplace for imports and exports. Buy and sell
              products worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href="/products" className="link link-hover">
                  Browse Products
                </a>
              </li>
              <li>
                <a href="/add-export" className="link link-hover">
                  Become an Exporter
                </a>
              </li>
              <li>
                <a href="#" className="link link-hover">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="link link-hover">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle"
                title="Twitter/X"
              >
                <FaXTwitter size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle"
                title="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle"
                title="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle"
                title="GitHub"
              >
                <FaGithub size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
          <p>&copy; {currentYear} ImportHub. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="link link-hover">
              Privacy Policy
            </a>
            <a href="#" className="link link-hover">
              Terms of Service
            </a>
            <a href="#" className="link link-hover">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
