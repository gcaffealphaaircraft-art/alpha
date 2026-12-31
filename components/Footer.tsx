
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  // Automatically update copyright year
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      {/* Background decorations */}
      <div className="footer-background-art" aria-hidden="true">

        <Image
          src="/fo3.png"
          alt=""
          width={260}
          height={260}
          className="footer-web footer-web-right"
        />

        <Image
          src="/fo3.png"
          alt=""
          width={150}
          height={220}
          className="footer-ghost footer-ghost-one"
        />

      </div>

      <div className="footer-shell">
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand-block">
            <Image
              src="/logo.webp"
              alt="Alpha Aircraft Systems"
              width={90}
              height={55}
              className="site-footer-logo"
            />

            <p className="footer-copy">
              Alpha Aircraft Systems empowers operators and
              maintenance teams with reliable APU repair,
              aircraft scanning, hydraulic, fuel, and welding
              solutions that keep fleets mission-ready.
            </p>

            {/* Social Media */}
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/AlphaAircraft/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://x.com/AlphaAircraft"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <FaXTwitter />
              </a>

              <a
                href="https://www.instagram.com/alphaaircraftsystemsinc/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/company/alpha-aircraft-systems/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://www.youtube.com/channel/UCGeWcTVdUipqi_Jon8FQUKg"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>

              <a
                href="https://in.pinterest.com/alphaaircraft/"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
              >
                <FaPinterestP />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-column">
            <h3>Quick Links</h3>

            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/exhibition">Exhibitions</Link>
            <Link href="/#certifications">Certifications</Link>
            <Link href="/31-years-of-alpha">
              31 Years of Alpha
            </Link>
          </div>

          {/* Services */}
          <div className="footer-links-column">
            <h3>Services</h3>

            <Link href="/a-p-u-overhaul-repairs">
              A.P.U. Overhaul &amp; Repairs
            </Link>

            <Link href="/fuel-systems-fuel-flow-transmitter">
              Fuel Systems &amp; Flow Transmitter
            </Link>

            <Link href="/plasma-spray-professional-welding">
              Plasma Spray &amp; Welding
            </Link>

            <Link href="/hydraulic-systems">
              Hydraulic Systems
            </Link>
          </div>

          {/* Additional Services */}
          <div className="footer-links-column footer-extra-services">

            <Link href="/aircraft-scanning">
              Aircraft Scanning
            </Link>

            <Link href="/borescope-services">
              Borescope Services
            </Link>

            <Link href="/c-s-d-pneumatic-systems">
              C.S.D. &amp; Pneumatic Systems
            </Link>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="footer-bottom-bar">

          <p>
            Copyright © {currentYear} Alpha Aircraft Systems.
            Powered by{" "}

            <a
              href="https://www.gcaffe.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#b84a2b" }}
            >
              G Caffe.
            </a>
          </p>

          <Image
            src="/fo2.png"
            alt=""
            width={850}
            height={150}
            className="footer-graveyard"
          />

        </div>

        {/* Hanging Spider */}
        <div className="footer-hanging-spider" aria-hidden="true">

          <span className="footer-spider-thread" />

          <Image
            src="/fo1.png"
            alt=""
            width={120}
            height={150}
          />

        </div>

      </div>
    </footer>
  );
}
