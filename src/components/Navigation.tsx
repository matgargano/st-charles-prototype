import { Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { label: 'Home', href: '#' },
    {
      label: 'About Us',
      href: '#',
      dropdown: ['History', 'Beliefs', 'Contact Us', 'News']
    },
    {
      label: 'Student Life',
      href: '#',
      dropdown: ['Academics', 'Activities', 'Athletics', 'Calendar']
    },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Our Staff', href: '#staff' },
    { label: 'Current Families', href: '#families' },
    { label: 'Support Us', href: '#support' }
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-st-charles-primary to-st-charles-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">SC</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">St. Charles School</h1>
              <p className="text-xs text-gray-600">Staten Island, NY</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="px-4 py-2 text-gray-700 hover:text-st-charles-primary font-medium text-sm flex items-center transition-colors"
                >
                  {item.label}
                  {item.dropdown && <ChevronDown className="w-4 h-4 ml-1" />}
                </a>
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 w-48 mt-1">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-st-charles-primary transition-colors"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="#apply"
              className="px-6 py-2.5 bg-st-charles-secondary text-white rounded-full font-semibold hover:bg-orange-600 transition-all shadow-md hover:shadow-lg"
            >
              Apply Now
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-md font-medium"
                >
                  {item.label}
                </a>
                {item.dropdown && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href="#apply"
              className="block mt-4 px-6 py-2.5 bg-st-charles-secondary text-white rounded-full font-semibold text-center hover:bg-orange-600"
            >
              Apply Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
