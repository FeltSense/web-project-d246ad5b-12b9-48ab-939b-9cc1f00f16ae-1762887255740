'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
  {/* Main Footer Content */}
  <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
    <div className="grid md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
      {/* Brand Section */}
      <div className="flex flex-col">
        <h3 className="text-white text-xl font-bold mb-6">Include</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Empowering businesses with inclusive solutions that drive growth and innovation.
        </p>
        <div className="flex gap-4 mt-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Facebook">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Twitter">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 002.856-3.915 9.953 9.953 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Instagram">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.752h3.554v1.381c.43-.664 1.195-1.61 2.905-1.61 2.121 0 3.71 1.388 3.71 4.368v5.613zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.915-1.71 1.144 0 1.915.759 1.915 1.71 0 .955-.771 1.71-1.915 1.71zm1.575 11.597H3.762V9.555h3.15v10.897zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Services Section */}
      <div className="flex flex-col">
        <h4 className="text-white text-lg font-semibold mb-6">Services</h4>
        <ul className="space-y-2">
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
              Consulting
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
              Strategy
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
              Implementation
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
              Support
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
              Training
            </a>
          </li>
        </ul>
      </div>

      {/* Company Section */}
      <div className="flex flex-col">
        <h4 className="text-white text-lg font-semibold mb-6">Company</h4>
        <ul className="space-y-2">
          <li>
            <a href="/" className="text-gray-400 hover:text-white transition-colors duration-200">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors duration-200">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              Careers
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Section */}
      <div className="flex flex-col">
        <h4 className="text-white text-lg font-semibold mb-6">Get In Touch</h4>
        <ul className="space-y-3">
          <li>
            <p className="text-gray-400 text-sm">
              <span className="text-gray-500">Email:</span>
              <br />
              <a href="mailto:hello@include.com" className="hover:text-white transition-colors duration-200">
                hello@include.com
              </a>
            </p>
          </li>
          <li>
            <p className="text-gray-400 text-sm">
              <span className="text-gray-500">Phone:</span>
              <br />
              <a href="tel:+1-555-123-4567" className="hover:text-white transition-colors duration-200">
                +1 (555) 123-4567
              </a>
            </p>
          </li>
          <li>
            <p className="text-gray-400 text-sm">
              <span className="text-gray-500">Hours:</span>
              <br />
              Mon - Fri, 9AM - 6PM EST
            </p>
          </li>
        </ul>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-gray-800 mt-12 pt-8">
      {/* Copyright */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <p className="text-gray-500 text-sm">
          © 2025 Include. All rights reserved.
        </p>
        <p className="text-gray-500 text-sm">
          Designed with precision. Built for inclusivity.
        </p>
      </div>
    </div>
  </div>
</footer>
  );
}