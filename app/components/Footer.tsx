import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';

export default function Footer() {
  const footerSections = [
    {
      title: 'Products',
      links: [
        { title: 'Laptops', href: '/shop' },
        { title: 'Dell Latitude in Karachi', href: '/dell-latitude-karachi' },
        { title: 'HP EliteBook in Karachi', href: '/hp-elitebook-karachi' },
        { title: 'Lenovo ThinkPad in Karachi', href: '/lenovo-thinkpad-karachi' },
        { title: 'HP ProBook in Karachi', href: '/hp-probook-karachi' },
        { title: 'Touch Screen Laptops in Karachi', href: '/touch-screen-laptop-karachi' },
        { title: 'Graphic Card Laptops in Karachi', href: '/workstation-graphic-card-laptop-karachi' },
        { title: 'Core i5 Laptops in Karachi', href: '/core-i5-laptop-karachi' },
        { title: 'Core i7 Laptops in Karachi', href: '/core-i7-laptop-karachi' },
        { title: 'Full HD Laptops in Karachi', href: '/full-hd-laptop-karachi' },
        { title: 'External Hard Drives', href: '/accessories' }
      ]
    },
    {
      title: 'Information',
      links: [
        { title: 'About Us', href: '/about' },
        { title: 'Best Laptop Shop in Karachi', href: '/guides/best-laptop-shop-in-karachi' },
        { title: 'Laptop Shop in Saddar', href: '/laptop-shop-saddar-karachi' },
        { title: 'Buying Guides', href: '/guides/used-laptop-buying-guide-karachi' },
        { title: 'Reviews', href: '/testimonials' },
        { title: 'FAQs', href: '/faq' }
      ]
    },
    {
      title: 'Policy',
      links: [
        { title: 'Payment Information', href: '/' },
        { title: 'Privacy Policy', href: '/policies' },
        { title: 'Replacement & Warranty', href: '/warranty' },
        { title: 'Warranty by Technezo', href: '/warranty' }
      ]
    },
    {
      title: 'Contact',
      links: [
        { title: 'Social media', href: '#' },
        { title: 'Contact Us', href: '#' }
      ]
    }
  ];

  return (
    <footer>
      {/* Links section */}
      <div className="bg-paklap-bg py-12">
        <div className="paklap-container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-semibold text-lg mb-4 text-paklap-dark">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <Link href={link.href} className="text-gray-600 hover:text-paklap-blue">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="bg-slate-950 py-8 text-white">
        <div className="paklap-container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center justify-center">
              <div className="h-12 w-36 relative bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 p-2 flex items-center justify-center">
                  <Image
                  height={300}
                  width={300}
                    src="/web-logo.png"
                    alt="Technezo Logo"
                    objectFit="contain"
                    className="h-20 w-32"
                  />
                </div>
              </div>
            </div>

            <div className="flex space-x-4 justify-center">
              <Link href="https://www.facebook.com/profile.php?id=100092973579912#">
                <div className="bg-slate-800 rounded-full w-10 h-10 flex items-center justify-center hover:bg-paklap-blue transition-colors">
                  <FontAwesomeIcon icon={faFacebook} className="h-5 w-5" />
                </div>
              </Link>
              <Link href="https://www.instagram.com/technezo_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
                <div className="bg-slate-800 rounded-full w-10 h-10 flex items-center justify-center hover:bg-paklap-blue transition-colors">
                  <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" />
                </div>
              </Link>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 text-center text-sm text-gray-400">
            © 2025 TECHNEZO, All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
