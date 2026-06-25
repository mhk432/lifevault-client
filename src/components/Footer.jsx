import Link from "next/link";

import {
  BookOpen,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="bg-[#0B1120] border-t border-cyan-500/20 text-gray-300">

  <div className="max-w-7xl mx-auto px-6 py-16">

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Logo & About */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Life<span className="text-cyan-400">Vault</span>
            </h2>
          </div>
        </div>

        <p className="text-sm leading-7 text-gray-400">
          Preserve life lessons, share wisdom and grow through
          meaningful experiences from people around the world.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Quick Links
        </h3>

        <ul className="space-y-3 text-sm">
          <li>
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/public-lessons"
              className="hover:text-cyan-400"
            >
              Public Lessons
            </Link>
          </li>

          <li>
            <Link
              href="/dashboard/add-lesson"
              className="hover:text-cyan-400"
            >
              Add Lesson
            </Link>
          </li>

          <li>
            <Link
              href="/pricing"
              className="hover:text-cyan-400"
            >
              Upgrade Plan
            </Link>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Contact Info
        </h3>

        <div className="space-y-4 text-sm">

          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-cyan-400" />
            <span>Dhaka, Bangladesh</span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-cyan-400" />
            <span>+880 1604800362</span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-cyan-400" />
            <span>support@lifevault.com</span>
          </div>

        </div>
      </div>

      {/* Social & Legal */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Follow Us
        </h3>

        <div className="flex gap-3 mb-6">

          <Link
            href="#"
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaFacebookF />
          </Link>

          <Link
            href="#"
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaInstagram />
          </Link>

          <Link
            href="#"
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaLinkedinIn />
          </Link>

          <Link
            href="#"
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaXTwitter />
          </Link>

        </div>

        <h3 className="text-lg font-semibold text-white mb-3">
          Legal
        </h3>

        <div className="flex flex-col gap-2 text-sm">
          <Link
            href="/terms"
            className="hover:text-cyan-400"
          >
            Terms & Conditions
          </Link>

          <Link
            href="/privacy"
            className="hover:text-cyan-400"
          >
            Privacy Policy
          </Link>
        </div>
      </div>

    </div>
  </div>

  {/* Bottom */}
  <div className="border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} LifeVault. All Rights Reserved.
    </div>
  </div>

</footer>
  );
};

export default Footer;