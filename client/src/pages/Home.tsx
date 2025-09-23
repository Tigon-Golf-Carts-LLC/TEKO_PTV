import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from 'wouter';
import { ExternalLink, Phone, Zap, Heart, CheckCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import tekoLogo from "@assets/TEKO PTV_1755522909061.png";

export default function Home() {
  return (
    <>
      <SEOHead 
        title="Coming Soon - TEKO Personal Transportation Vehicle"
        description="Revolutionary personal transportation solutions that will transform how you travel with TEKO PTV's innovative mobility technology. Call 1-844-844-6638."
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Large Logo Display */}
            <div className="mb-8">
              <div className="flex justify-center mb-6">
                <img 
                  src={tekoLogo} 
                  alt="TEKO PTV Logo" 
                  className="h-24 sm:h-32 lg:h-40 w-auto"
                />
              </div>
              <div className="text-lg sm:text-xl text-gray-600 font-medium tracking-wide">
                Personal Transportation Vehicle
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-[hsl(var(--teko-navy))]">Coming Soon</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Revolutionary personal transportation solutions that will transform how you travel. 
              The future of mobility is arriving with TEKO Personal Transportation Vehicle.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <a 
                href="https://example.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button className="teko-gradient text-white px-8 py-4 text-lg font-semibold hover-lift">
                  Visit this site for other Personal Transportation Vehicles
                  <ExternalLink className="ml-2 h-5 w-5" />
                </Button>
              </a>
              
              <a href="tel:1-844-844-6638">
                <Button 
                  variant="outline" 
                  className="border-2 border-[hsl(var(--teko-navy))] text-[hsl(var(--teko-navy))] px-8 py-4 text-lg font-semibold hover:bg-[hsl(var(--teko-navy))] hover:text-white transition-all duration-300"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  1-844-844-6638
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About TEKO Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-[hsl(var(--teko-purple))]">TEKO Personal Transportation Vehicle</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              TEKO represents the next generation of personal transportation vehicles, combining cutting-edge technology 
              with sustainable mobility solutions. Our innovative approach to personal transportation will revolutionize 
              how people move in urban and suburban environments.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 bg-slate-50 hover-lift border-0">
              <CardContent className="p-0">
                <div className="w-16 h-16 teko-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
                <p className="text-gray-600">Advanced technology meets practical transportation needs in every TEKO Personal Transportation Vehicle.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 bg-slate-50 hover-lift border-0">
              <CardContent className="p-0">
                <div className="w-16 h-16 teko-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainability</h3>
                <p className="text-gray-600">Eco-friendly personal transportation solutions that reduce environmental impact while enhancing mobility.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 bg-slate-50 hover-lift border-0">
              <CardContent className="p-0">
                <div className="w-16 h-16 teko-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Reliability</h3>
                <p className="text-gray-600">Built for dependable daily use, TEKO Personal Transportation Vehicles deliver consistent performance.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Company Policies</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive policies and guidelines that govern our operations and ensure the highest standards 
              of service for TEKO Personal Transportation Vehicle customers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* General Policies */}
            <Card className="p-6 policy-card">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-[hsl(var(--teko-navy))] mb-4">General Policies</h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="/policies/terms-conditions">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Terms & Conditions
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/policies/return-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Return Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/policies/privacy-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Privacy Policy
                      </span>
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Service Policies */}
            <Card className="p-6 policy-card">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-[hsl(var(--teko-navy))] mb-4">Service Policies</h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="/service-policies/delivery-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Delivery Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/service-policies/rental-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Rental Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/service-policies/storage-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Storage Policy
                      </span>
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Content Policies */}
            <Card className="p-6 policy-card">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-[hsl(var(--teko-navy))] mb-4">Content Policies</h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="/content-policies/publishing-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Publishing Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/content-policies/feedback-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Feedback Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/content-policies/corrections-policy">
                      <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                        Corrections Policy
                      </span>
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Work Policies */}
            <Card className="p-6 policy-card md:col-span-2 lg:col-span-3">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-[hsl(var(--teko-navy))] mb-4">Work Policies</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/work-policies/diversity-policy">
                    <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                      Diversity Policy
                    </span>
                  </Link>
                  <Link href="/work-policies/ethics-policy">
                    <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                      Ethics Policy
                    </span>
                  </Link>
                  <Link href="/work-policies/staffing-report">
                    <span className="text-gray-600 hover:text-[hsl(var(--teko-purple))] transition-colors flex items-center cursor-pointer">
                      Staffing Report
                    </span>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[hsl(var(--teko-navy))] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Get the latest updates on TEKO Personal Transportation Vehicle development and launch timeline.
            Contact us today for more information.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="tel:1-844-844-6638">
              <Button className="bg-white text-[hsl(var(--teko-navy))] px-8 py-4 text-lg font-semibold hover-lift hover:bg-gray-100">
                <Phone className="mr-2 h-5 w-5" />
                Call 1-844-844-6638
              </Button>
            </a>
            
            <div className="text-blue-100">
              <p className="text-sm">Business Hours: Monday - Friday, 9AM - 6PM EST</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
