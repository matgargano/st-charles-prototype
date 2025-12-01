import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'About Us', href: '#about' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Academics', href: '#academics' },
    { label: 'Student Life', href: '#student-life' },
    { label: 'Contact', href: '#contact' }
  ];

  const resources = [
    { label: 'Calendar', href: '#calendar' },
    { label: 'Staff Directory', href: '#staff' },
    { label: 'Parent Portal', href: '#portal' },
    { label: 'News & Events', href: '#news' },
    { label: 'Employment', href: '#careers' },
    { label: 'Support Us', href: '#donate' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-st-charles-accent to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-st-charles-primary to-st-charles-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">SC</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">St. Charles School</h3>
                <p className="text-sm text-blue-200">Staten Island, NY</p>
              </div>
            </div>
            <p className="text-blue-200 mb-6 leading-relaxed">
              Faith, Academic Excellence, and Community. Preparing students for excellence in academics,
              character, and faith since 1906.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-blue-200 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-st-charles-secondary mr-0 group-hover:mr-2 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-blue-200 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-st-charles-secondary mr-0 group-hover:mr-2 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-st-charles-secondary mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-blue-200">644 Penn Avenue</p>
                  <p className="text-blue-200">Staten Island, NY 10306</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-st-charles-secondary mr-3 flex-shrink-0" />
                <a href="tel:718-987-6515" className="text-blue-200 hover:text-white transition-colors">
                  (718) 987-6515
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-st-charles-secondary mr-3 flex-shrink-0" />
                <a href="mailto:office@saintcharlesschoolsi.org" className="text-blue-200 hover:text-white transition-colors">
                  office@saintcharlesschoolsi.org
                </a>
              </div>
            </div>
            <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <p className="text-sm text-blue-200 mb-2">School Hours:</p>
              <p className="text-white font-semibold">8:00 AM - 2:45 PM</p>
              <p className="text-sm text-blue-200 mt-1">Monday - Friday</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} St. Charles School. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-blue-200 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-blue-200 hover:text-white transition-colors">
                Terms of Use
              </a>
              <a href="#accessibility" className="text-blue-200 hover:text-white transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
