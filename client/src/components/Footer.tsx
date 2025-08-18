import { Link } from 'wouter';
import { Phone } from 'lucide-react';
import tekoLogo from "@assets/TEKO PTV_1755522909061.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <img 
                src={tekoLogo} 
                alt="TEKO PTV Logo" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              TEKO Personal Transportation Vehicle - Revolutionizing personal mobility with innovative, 
              sustainable transportation solutions for the modern world.
            </p>
            <div className="flex items-center text-[hsl(var(--teko-purple))]">
              <Phone className="h-5 w-5 mr-2" />
              <a href="tel:1-844-847-9438" className="hover:text-white transition-colors">
                1-844-847-9438
              </a>
            </div>
          </div>
          
          {/* Policies Column 1 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">General Policies</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/policies/terms-conditions">
                  <span className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</span>
                </Link>
              </li>
              <li>
                <Link href="/policies/return-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Return Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
                </Link>
              </li>
            </ul>
            
            <h3 className="text-lg font-semibold mb-4 mt-8">Service Policies</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/service-policies/delivery-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Delivery Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/service-policies/rental-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Rental Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/service-policies/storage-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Storage Policy</span>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Policies Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Content Policies</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/content-policies/publishing-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Publishing Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/content-policies/feedback-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Feedback Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/content-policies/corrections-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Corrections Policy</span>
                </Link>
              </li>
            </ul>
            
            <h3 className="text-lg font-semibold mb-4 mt-8">Work Policies</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/work-policies/diversity-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Diversity Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/work-policies/ethics-policy">
                  <span className="hover:text-white transition-colors cursor-pointer">Ethics Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/work-policies/staffing-report">
                  <span className="hover:text-white transition-colors cursor-pointer">Staffing Report</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2024 TEKO Personal Transportation Vehicle. All rights reserved.
          </div>
          <div className="text-gray-400 text-sm mt-4 sm:mt-0">
            tekoptv.com | Personal Transportation Vehicles
          </div>
        </div>
      </div>
    </footer>
  );
}
