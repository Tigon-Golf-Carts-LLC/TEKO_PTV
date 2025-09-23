import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Key } from "lucide-react";

export default function RentalPolicy() {
  return (
    <>
      <SEOHead
        title="Rental Policy - TEKO Personal Transportation Vehicle"
        description="Explore TEKO PTV rental options and policies for Personal Transportation Vehicle rentals with flexible programs and competitive rates. Call 1-844-844-6638."
        keywords="TEKO rental policy, PTV rental, Personal Transportation Vehicle rental, TEKO lease options"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Rental Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Key className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Rental Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-blue-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Rental Inquiries</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              for rental availability, pricing, and reservation information.
            </p>
          </div>

          <h2>Rental Program Overview</h2>
          <p>
            TEKO Personal Transportation Vehicle offers flexible rental programs designed to meet diverse mobility needs. 
            Whether you need a PTV for short-term use, are considering a purchase, or require temporary transportation solutions, 
            our rental program provides access to cutting-edge Personal Transportation Vehicle technology.
          </p>

          <h2>Rental Options</h2>

          <h3>Short-Term Rentals</h3>
          <ul>
            <li><strong>Daily Rentals:</strong> 1-7 days for special events, testing, or temporary needs</li>
            <li><strong>Weekly Rentals:</strong> 1-4 weeks for extended trials or short-term projects</li>
            <li><strong>Event Rentals:</strong> Specialized packages for conferences, demonstrations, or corporate events</li>
            <li><strong>Test Drive Program:</strong> 24-48 hour experience rentals for potential buyers</li>
          </ul>

          <h3>Long-Term Rentals</h3>
          <ul>
            <li><strong>Monthly Rentals:</strong> 1-12 months with discounted rates</li>
            <li><strong>Seasonal Rentals:</strong> 3-6 month packages perfect for seasonal use</li>
            <li><strong>Corporate Rentals:</strong> Fleet rentals for businesses and organizations</li>
            <li><strong>Rent-to-Own:</strong> Rental payments applied toward eventual purchase</li>
          </ul>

          <h2>Eligibility Requirements</h2>
          <p>
            To rent a TEKO Personal Transportation Vehicle, customers must meet these requirements:
          </p>
          <ul>
            <li><strong>Age:</strong> Minimum 18 years old (21+ for premium models)</li>
            <li><strong>License:</strong> Valid driver's license or government-issued ID</li>
            <li><strong>Insurance:</strong> Proof of personal liability insurance (rental insurance available)</li>
            <li><strong>Credit Check:</strong> Credit verification for rentals over 7 days</li>
            <li><strong>Safety Training:</strong> Completion of TEKO PTV safety orientation</li>
          </ul>

          <h2>Rental Process</h2>
          <p>
            Renting a TEKO Personal Transportation Vehicle is straightforward:
          </p>
          <ol>
            <li><strong>Reservation:</strong> Call 1-844-844-6638 or visit our website to check availability</li>
            <li><strong>Documentation:</strong> Provide required identification and insurance information</li>
            <li><strong>Safety Briefing:</strong> Complete mandatory PTV operation and safety training</li>
            <li><strong>Inspection:</strong> Pre-rental inspection and condition documentation</li>
            <li><strong>Agreement:</strong> Sign rental agreement and payment processing</li>
            <li><strong>Delivery/Pickup:</strong> Arrange PTV delivery or pickup from TEKO location</li>
          </ol>

          <h2>Pricing and Payment</h2>
          
          <h3>Rental Rates</h3>
          <ul>
            <li><strong>Daily Rate:</strong> Starting from $149/day (varies by model)</li>
            <li><strong>Weekly Rate:</strong> 15% discount on daily rate for 7+ day rentals</li>
            <li><strong>Monthly Rate:</strong> 25% discount on daily rate for 30+ day rentals</li>
            <li><strong>Corporate Rates:</strong> Volume discounts available for fleet rentals</li>
          </ul>

          <h3>Additional Fees</h3>
          <ul>
            <li><strong>Security Deposit:</strong> $500-$2,000 depending on PTV model</li>
            <li><strong>Delivery/Pickup:</strong> $75 within 50 miles (free for weekly+ rentals)</li>
            <li><strong>Late Return:</strong> $50 per hour for returns past agreed time</li>
            <li><strong>Cleaning Fee:</strong> $100 if returned in unsatisfactory condition</li>
          </ul>

          <h2>Insurance and Coverage</h2>
          <p>
            TEKO Personal Transportation Vehicle rental insurance options:
          </p>
          <ul>
            <li><strong>Personal Coverage:</strong> Your existing insurance may cover PTV rentals</li>
            <li><strong>TEKO Rental Insurance:</strong> Comprehensive coverage available for $25/day</li>
            <li><strong>Liability Protection:</strong> Minimum $1M liability coverage required</li>
            <li><strong>Damage Waiver:</strong> Optional damage waiver reduces customer liability</li>
          </ul>

          <h2>Rental Terms and Conditions</h2>
          
          <h3>Usage Restrictions</h3>
          <ul>
            <li>TEKO Personal Transportation Vehicles are for on-road use only (unless specified)</li>
            <li>No modifications or alterations to rental PTVs permitted</li>
            <li>Maximum daily mileage limits may apply to certain rental agreements</li>
            <li>Rentals limited to continental United States unless special arrangements made</li>
          </ul>

          <h3>Maintenance During Rental</h3>
          <ul>
            <li><strong>Charging:</strong> Customer responsible for daily charging and battery maintenance</li>
            <li><strong>Cleaning:</strong> Regular cleaning and care expected during rental period</li>
            <li><strong>Issues:</strong> Report any problems or damage immediately to TEKO support</li>
            <li><strong>Emergency Service:</strong> 24/7 roadside assistance available</li>
          </ul>

          <h2>Return Procedures</h2>
          <p>
            When returning your TEKO Personal Transportation Vehicle rental:
          </p>
          <ul>
            <li>Return PTV with at least 50% battery charge</li>
            <li>Clean interior and exterior to rental condition</li>
            <li>Include all original accessories and documentation</li>
            <li>Allow time for post-rental inspection</li>
            <li>Settle any additional charges or fees</li>
          </ul>

          <h2>Damage and Liability</h2>
          <p>
            Rental customers are responsible for:
          </p>
          <ul>
            <li>Any damage beyond normal wear and tear</li>
            <li>Theft or total loss of the Personal Transportation Vehicle</li>
            <li>Traffic violations and fines incurred during rental period</li>
            <li>Excessive cleaning requirements</li>
            <li>Missing accessories or components</li>
          </ul>

          <h2>Extensions and Early Returns</h2>
          
          <h3>Rental Extensions</h3>
          <ul>
            <li>Extensions subject to availability and prior approval</li>
            <li>Contact TEKO at least 24 hours before scheduled return</li>
            <li>Extended periods charged at applicable daily/weekly rates</li>
            <li>Additional security deposit may be required</li>
          </ul>

          <h3>Early Returns</h3>
          <ul>
            <li>Early returns accepted with 24-hour notice</li>
            <li>No refunds for unused rental days on short-term rentals</li>
            <li>Partial refunds may apply to monthly rentals returned early</li>
            <li>Security deposit released upon successful vehicle inspection</li>
          </ul>

          <h2>Corporate and Fleet Rentals</h2>
          <p>
            TEKO offers specialized programs for business customers:
          </p>
          <ul>
            <li><strong>Volume Discounts:</strong> Reduced rates for multiple PTV rentals</li>
            <li><strong>Dedicated Support:</strong> Assigned account representative for large accounts</li>
            <li><strong>Flexible Billing:</strong> Monthly invoicing and corporate payment terms</li>
            <li><strong>Custom Agreements:</strong> Tailored rental terms for specific business needs</li>
          </ul>

          <h2>Contact Rental Department</h2>
          <p>
            For rental reservations, questions, or assistance:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Rental Services</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Sunday, 7AM - 9PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our rental specialists can help you find the perfect TEKO Personal Transportation Vehicle 
              for your specific needs and duration.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
