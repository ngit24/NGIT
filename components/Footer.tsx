"use client";

import React from "react";
import { Twitter, Linkedin, Instagram, Youtube, Phone, Mail } from "lucide-react";

const Footer = () => {
  const quickLinks = ['Admissions', 'Examinations', 'Departments', 'Alumni', 'Contact Us'];
  const socialIcons = [Twitter, Linkedin, Instagram, Youtube];
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 py-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: '"Outfit", sans-serif' }}>NGIT</h2>
            <p className="text-slate-500 mb-8 max-w-sm leading-relaxed">
              Survey No. 35, Kachawanisingaram Village, <br />
              35, Uppal, Hyderabad, Telangana 500039.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {quickLinks.map((item) => (
                <li key={item}><a href="#" className="hover:text-orange-500 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-orange-600" /> +91 91009 65022
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-orange-600" /> principal@ngit.ac.in
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>&copy; {currentYear} Neil Gogte Institute of Technology. All rights reserved.</p>
          <p>Designed by localhost969.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
