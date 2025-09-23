import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Archive } from "lucide-react";

export default function StoragePolicy() {
  return (
    <>
      <SEOHead
        title="Storage Policy - TEKO Personal Transportation Vehicle"
        description="Learn about TEKO PTV storage services and policies for Personal Transportation Vehicle storage with secure, climate-controlled facilities. Call 1-844-844-6638."
        keywords="TEKO storage policy, PTV storage, Personal Transportation Vehicle storage, TEKO vehicle storage"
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
              <BreadcrumbPage>Storage Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Archive className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Storage Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-amber-600 mr-2" />
              <span className="font-semibold text-amber-800">Storage Inquiries</span>
            </div>
            <p className="text-amber-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-amber-600 font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              for storage availability, facility tours, and pricing information.
            </p>
          </div>

          <h2>Storage Services Overview</h2>
          <p>
            TEKO Personal Transportation Vehicle offers professional storage services designed specifically for PTV owners 
            who need secure, climate-controlled storage solutions. Our facilities are equipped with specialized infrastructure 
            to maintain your Personal Transportation Vehicle in optimal condition during storage periods.
          </p>

          <h2>Storage Facility Features</h2>
          <p>
            TEKO storage facilities provide premium protection for your Personal Transportation Vehicle:
          </p>
          <ul>
            <li><strong>Climate Control:</strong> Temperature and humidity regulated environment</li>
            <li><strong>Security Systems:</strong> 24/7 monitoring, access control, and surveillance</li>
            <li><strong>Battery Management:</strong> Automated charging systems to maintain battery health</li>
            <li><strong>Fire Suppression:</strong> Advanced fire detection and suppression systems</li>
            <li><strong>Indoor Storage:</strong> Complete protection from weather and environmental factors</li>
            <li><strong>Accessibility:</strong> Convenient access hours and retrieval services</li>
          </ul>

          <h2>Storage Options</h2>

          <h3>Short-Term Storage</h3>
          <ul>
            <li><strong>Duration:</strong> 1-30 days for temporary storage needs</li>
            <li><strong>Use Cases:</strong> Travel, home renovations, seasonal storage</li>
            <li><strong>Access:</strong> Daily access during facility hours</li>
            <li><strong>Pricing:</strong> $15/day for standard storage spaces</li>
          </ul>

          <h3>Long-Term Storage</h3>
          <ul>
            <li><strong>Duration:</strong> 1-12 months with discounted monthly rates</li>
            <li><strong>Benefits:</strong> Comprehensive preparation and maintenance services</li>
            <li><strong>Monitoring:</strong> Regular inspection and status reporting</li>
            <li><strong>Pricing:</strong> $300/month with discounts for longer commitments</li>
          </ul>

          <h3>Premium Storage</h3>
          <ul>
            <li><strong>Features:</strong> Private storage bays with dedicated charging stations</li>
            <li><strong>Services:</strong> Detailing, maintenance, and concierge services</li>
            <li><strong>Access:</strong> 24/7 access with advance notification</li>
            <li><strong>Pricing:</strong> $500/month including premium services</li>
          </ul>

          <h2>Storage Preparation Process</h2>
          <p>
            TEKO technicians prepare your Personal Transportation Vehicle for storage:
          </p>
          <ul>
            <li><strong>Inspection:</strong> Complete condition assessment and documentation</li>
            <li><strong>Cleaning:</strong> Thorough interior and exterior cleaning</li>
            <li><strong>Battery Prep:</strong> Battery conditioning for optimal storage health</li>
            <li><strong>Fluid Check:</strong> Verification of all fluid levels and conditions</li>
            <li><strong>Component Protection:</strong> Application of protective measures as needed</li>
            <li><strong>Documentation:</strong> Photo documentation and condition report</li>
          </ul>

          <h2>Battery Management During Storage</h2>
          <p>
            Proper battery care is crucial for Personal Transportation Vehicle storage:
          </p>
          <ul>
            <li><strong>Charging Schedule:</strong> Automated charging cycles to maintain 50-80% capacity</li>
            <li><strong>Temperature Control:</strong> Optimal storage temperature for battery longevity</li>
            <li><strong>Monitoring:</strong> Regular battery health checks and performance monitoring</li>
            <li><strong>Conditioning:</strong> Periodic conditioning cycles to prevent degradation</li>
            <li><strong>Alerts:</strong> Immediate notification of any battery-related issues</li>
          </ul>

          <h2>Security and Access</h2>
          
          <h3>Security Measures</h3>
          <ul>
            <li>Gated facility with electronic access control</li>
            <li>24/7 security monitoring and surveillance systems</li>
            <li>Individual unit access codes and tracking</li>
            <li>On-site security personnel during peak hours</li>
            <li>Comprehensive insurance coverage for stored vehicles</li>
          </ul>

          <h3>Access Procedures</h3>
          <ul>
            <li><strong>Standard Hours:</strong> Monday-Saturday 7AM-7PM, Sunday 10AM-5PM</li>
            <li><strong>After-Hours:</strong> Available with 24-hour advance notice</li>
            <li><strong>Access Code:</strong> Unique code provided to authorized individuals</li>
            <li><strong>Identification:</strong> Photo ID required for facility access</li>
            <li><strong>Escort Service:</strong> TEKO staff available to assist with retrieval</li>
          </ul>

          <h2>Maintenance During Storage</h2>
          <p>
            Optional maintenance services available during storage:
          </p>
          <ul>
            <li><strong>Basic Service:</strong> Monthly inspection and basic maintenance ($75/month)</li>
            <li><strong>Full Service:</strong> Comprehensive maintenance and detailing ($150/month)</li>
            <li><strong>Emergency Response:</strong> Immediate response to any issues or alerts</li>
            <li><strong>Seasonal Prep:</strong> Pre-season preparation and system checks</li>
            <li><strong>Software Updates:</strong> Installation of firmware and software updates</li>
          </ul>

          <h2>Storage Agreement Terms</h2>
          
          <h3>Payment Terms</h3>
          <ul>
            <li><strong>Payment Due:</strong> First month's storage fee due at check-in</li>
            <li><strong>Billing Cycle:</strong> Monthly billing for ongoing storage</li>
            <li><strong>Security Deposit:</strong> One month's storage fee as security deposit</li>
            <li><strong>Auto-Pay:</strong> Automatic payment options available</li>
            <li><strong>Late Fees:</strong> $25 fee for payments more than 5 days late</li>
          </ul>

          <h3>Contract Terms</h3>
          <ul>
            <li><strong>Minimum Term:</strong> 30-day minimum for all storage agreements</li>
            <li><strong>Termination:</strong> 7-day notice required for storage termination</li>
            <li><strong>Rate Changes:</strong> 30-day notice for any rate adjustments</li>
            <li><strong>Liability:</strong> Customer responsible for insurance coverage</li>
          </ul>

          <h2>Retrieval Process</h2>
          <p>
            Retrieving your TEKO Personal Transportation Vehicle from storage:
          </p>
          <ul>
            <li><strong>Notice:</strong> 24-hour advance notice preferred for retrieval</li>
            <li><strong>Inspection:</strong> Pre-retrieval inspection and system checks</li>
            <li><strong>Preparation:</strong> PTV prepared for immediate use</li>
            <li><strong>Documentation:</strong> Final condition report and comparison</li>
            <li><strong>Payment:</strong> Settlement of any outstanding storage fees</li>
          </ul>

          <h2>Insurance and Liability</h2>
          <p>
            Storage insurance and liability information:
          </p>
          <ul>
            <li><strong>Facility Insurance:</strong> TEKO maintains comprehensive facility coverage</li>
            <li><strong>Customer Insurance:</strong> Personal insurance recommended for individual vehicles</li>
            <li><strong>Liability Limits:</strong> TEKO liability limited to storage fee amounts</li>
            <li><strong>Claims Process:</strong> Prompt reporting required for any damage claims</li>
          </ul>

          <h2>Seasonal Storage Programs</h2>
          <p>
            Special programs for seasonal Personal Transportation Vehicle storage:
          </p>
          <ul>
            <li><strong>Winter Storage:</strong> October-April protection from harsh weather</li>
            <li><strong>Summer Storage:</strong> June-August for vacation or travel periods</li>
            <li><strong>Seasonal Discounts:</strong> Reduced rates for 6-month seasonal agreements</li>
            <li><strong>Preparation Service:</strong> Complete winterization and summer prep services</li>
          </ul>

          <h2>Special Considerations</h2>
          
          <h3>High-Value Vehicles</h3>
          <ul>
            <li>Enhanced security measures for premium TEKO models</li>
            <li>Additional insurance verification requirements</li>
            <li>Private storage bay options for maximum security</li>
            <li>Dedicated handling by certified technicians</li>
          </ul>

          <h3>Long-Distance Storage</h3>
          <ul>
            <li>Transportation services to and from storage facility</li>
            <li>Coordination with customer's location nationwide</li>
            <li>Remote monitoring and status reporting</li>
            <li>Flexible retrieval scheduling for distant customers</li>
          </ul>

          <h2>Contact Storage Services</h2>
          <p>
            For storage reservations, facility tours, or questions:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Storage Services</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Saturday, 8AM - 6PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our storage specialists can help you choose the right storage solution for your 
              Personal Transportation Vehicle and provide facility tours.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
