import { useState } from 'react';
import { Link } from 'wouter';
import tekoLogo from "@assets/TEKO PTV_1755522909061.png";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <img 
                src={tekoLogo} 
                alt="TEKO PTV Logo" 
                className="h-14 w-auto"
              />
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/">
                <Button variant="ghost" className="text-gray-700 hover:text-[hsl(var(--teko-purple))] px-3 py-2 text-sm font-medium">
                  Home
                </Button>
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-gray-700 hover:text-[hsl(var(--teko-purple))] px-3 py-2 text-sm font-medium">
                    Policies
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>General Policies</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/policies/terms-conditions">Terms & Conditions</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/policies/return-policy">Return Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/policies/privacy-policy">Privacy Policy</Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Service Policies</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/service-policies/delivery-policy">Delivery Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/service-policies/rental-policy">Rental Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/service-policies/storage-policy">Storage Policy</Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Content Policies</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/content-policies/publishing-policy">Publishing Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-policies/feedback-policy">Feedback Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-policies/corrections-policy">Corrections Policy</Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Work Policies</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/work-policies/diversity-policy">Diversity Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/work-policies/ethics-policy">Ethics Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/work-policies/staffing-report">Staffing Report</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <a href="tel:1-844-847-9438">
                <Button className="teko-gradient text-white px-4 py-2 text-sm font-medium hover:opacity-90">
                  Call Now
                </Button>
              </a>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-[hsl(var(--teko-purple))]"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/">
              <Button variant="ghost" className="w-full text-left justify-start text-gray-700 hover:text-[hsl(var(--teko-purple))]">
                Home
              </Button>
            </Link>
            <div className="px-3 py-2 text-sm text-gray-500 font-medium">Policies</div>
            <div className="pl-6 space-y-1">
              <Link href="/policies/terms-conditions">
                <Button variant="ghost" className="w-full text-left justify-start text-sm text-gray-600">
                  Terms & Conditions
                </Button>
              </Link>
              <Link href="/policies/return-policy">
                <Button variant="ghost" className="w-full text-left justify-start text-sm text-gray-600">
                  Return Policy
                </Button>
              </Link>
              <Link href="/policies/privacy-policy">
                <Button variant="ghost" className="w-full text-left justify-start text-sm text-gray-600">
                  Privacy Policy
                </Button>
              </Link>
            </div>
            <div className="mx-3 my-2">
              <a href="tel:1-844-847-9438">
                <Button className="w-full teko-gradient text-white">
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
