// Footer component - Clean Urban / Cyber Blue themed
import React from "react";
import { FaXTwitter, FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa6";
import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-300 bg-base-100 text-base-content">
      <div className="container mx-auto px-4 py-14">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Brand */}
          <div>
            <h3 className="text-xl font-black tracking-tight">
              🚢 <span className="text-primary">ImportHub</span>
            </h3>

            <p className="mt-4 text-sm text-base-content/70 leading-relaxed max-w-sm">
              A modern import-export marketplace connecting global buyers and
              suppliers with secure trade, verified products, and real-time access
              to international opportunities.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a className="btn btn-circle btn-sm btn-ghost hover:text-primary">
                <FaXTwitter size={18} />
              </a>
              <a className="btn btn-circle btn-sm btn-ghost hover:text-primary">
                <FaFacebook size={18} />
              </a>
              <a className="btn btn-circle btn-sm btn-ghost hover:text-primary">
                <FaLinkedin size={18} />
              </a>
              <a className="btn btn-circle btn-sm btn-ghost hover:text-primary">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-base-content/60">
              Navigation
            </h4>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link className="hover:text-primary transition" to="/products">
                  Browse Products
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition" to="/add-export">
                  Become an Exporter
                </Link>
              </li>
              <li>
                <a className="hover:text-primary transition" href="#">
                  About Platform
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition" href="#">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Trust / Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-base-content/60">
              Platform
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-base-content/70">
              <li>🌍 Global trade network</li>
              <li>🚢 Fast international logistics</li>
              <li>🔒 Secure transactions</li>
              <li>📦 Verified suppliers & buyers</li>
              <li>⚡ Real-time product updates</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-base-300"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-base-content/60">
          <p>
            © {year} <span className="text-primary font-semibold">ImportHub</span>. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a className="hover:text-primary transition" href="#">
              Privacy
            </a>
            <a className="hover:text-primary transition" href="#">
              Terms
            </a>
            <a className="hover:text-primary transition" href="#">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}