import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Truck } from "lucide-react";

export default function DeliveryPolicy() {
  return (
    <>
      <SEOHead
        title="Delivery Policy - TEKO Personal Transportation Vehicle"
        description="Learn about TEKO PTV delivery options, shipping times, and specialized Personal Transportation Vehicle delivery services with professional logistics. Call 1-844-844-6638."
        keywords="TEKO delivery policy, PTV shipping, Personal Transportation Vehicle delivery, TEKO transportation"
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
              <BreadcrumbPage>Delivery Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Truck className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Delivery Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-green-600 mr-2" />
              <span className="font-semibold text-green-800">Delivery Questions?</span>
            </div>
            <p className="text-green-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-green-600 font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              for delivery scheduling and tracking information.
            </p>
          </div>

          <h2>Delivery Overview</h2>
          <p>
            TEKO Personal Transportation Vehicle provides specialized delivery services designed specifically for our PTV products. 
            Due to the unique nature of Personal Transportation Vehicles, we use professional logistics partners with experience 
            in handling advanced mobility devices safely and efficiently.
          </p>

          <h2>Delivery Options</h2>
          
          <h3>Standard Delivery</h3>
          <ul>
            <li><strong>Timeline:</strong> 5-10 business days within continental United States</li>
            <li><strong>Coverage:</strong> Available to most residential and commercial addresses</li>
            <li><strong>Cost:</strong> Free delivery on all TEKO Personal Transportation Vehicle orders</li>
            <li><strong>Service:</strong> Curbside delivery with delivery confirmation</li>
          </ul>

          <h3>Premium White Glove Delivery</h3>
          <ul>
            <li><strong>Timeline:</strong> 3-7 business days with scheduled appointment</li>
            <li><strong>Service:</strong> Full setup and demonstration by TEKO certified technicians</li>
            <li><strong>Includes:</strong> Unboxing, assembly, safety check, and initial user training</li>
            <li><strong>Cost:</strong> Complimentary with premium TEKO PTV models</li>
          </ul>

          <h3>Express Delivery</h3>
          <ul>
            <li><strong>Timeline:</strong> 1-3 business days (select metropolitan areas)</li>
            <li><strong>Availability:</strong> Major cities and surrounding areas</li>
            <li><strong>Scheduling:</strong> Flexible time windows including evenings and weekends</li>
            <li><strong>Cost:</strong> Additional fees apply based on location</li>
          </ul>

          <h2>Delivery Preparation</h2>
          <p>
            To ensure smooth delivery of your TEKO Personal Transportation Vehicle:
          </p>
          <ul>
            <li><strong>Access:</strong> Ensure clear pathway for delivery personnel and equipment</li>
            <li><strong>Space:</strong> Provide adequate space for PTV unloading and positioning</li>
            <li><strong>Availability:</strong> Be available during scheduled delivery window</li>
            <li><strong>Identification:</strong> Valid ID required for delivery confirmation</li>
            <li><strong>Power:</strong> Ensure electrical outlet access if immediate charging is desired</li>
          </ul>

          <h2>Specialized Handling</h2>
          <p>
            TEKO Personal Transportation Vehicles require specialized handling during delivery:
          </p>
          <ul>
            <li>Climate-controlled transport to protect electronic components</li>
            <li>Certified delivery personnel trained in PTV handling procedures</li>
            <li>Custom packaging designed for Personal Transportation Vehicle protection</li>
            <li>Professional equipment for safe loading and unloading</li>
            <li>Battery safety protocols during transport and delivery</li>
          </ul>

          <h2>Delivery Tracking</h2>
          <p>
            Track your TEKO Personal Transportation Vehicle delivery:
          </p>
          <ul>
            <li><strong>Confirmation:</strong> Order confirmation with estimated delivery date</li>
            <li><strong>Dispatch:</strong> Notification when your PTV ships from our facility</li>
            <li><strong>Progress:</strong> Real-time tracking updates during transit</li>
            <li><strong>Scheduling:</strong> Delivery appointment scheduling 24-48 hours in advance</li>
            <li><strong>Completion:</strong> Delivery confirmation and receipt</li>
          </ul>

          <h2>Delivery Areas</h2>
          
          <h3>Standard Delivery Areas</h3>
          <ul>
            <li>All 50 United States</li>
            <li>Washington D.C.</li>
            <li>Most residential and commercial addresses</li>
            <li>Accessible locations with standard delivery vehicle access</li>
          </ul>

          <h3>Special Delivery Considerations</h3>
          <ul>
            <li><strong>Rural areas:</strong> May require additional delivery time</li>
            <li><strong>Islands:</strong> Special arrangements for Hawaiian and other island deliveries</li>
            <li><strong>Military bases:</strong> Coordinated delivery with base security requirements</li>
            <li><strong>High-security locations:</strong> Advanced scheduling required</li>
          </ul>

          <h2>Delivery Inspection</h2>
          <p>
            Upon delivery of your TEKO Personal Transportation Vehicle:
          </p>
          <ul>
            <li>Inspect the PTV for any visible damage or missing components</li>
            <li>Verify serial numbers match your order confirmation</li>
            <li>Test basic functions if delivered fully assembled</li>
            <li>Document any concerns immediately with delivery personnel</li>
            <li>Sign delivery confirmation only after satisfactory inspection</li>
          </ul>

          <h2>Delivery Issues and Resolution</h2>
          <p>
            If issues occur during delivery:
          </p>
          <ul>
            <li><strong>Damage:</strong> Report immediately to delivery personnel and TEKO support</li>
            <li><strong>Missing items:</strong> Check packaging thoroughly and report shortages</li>
            <li><strong>Wrong item:</strong> Do not accept incorrect Personal Transportation Vehicle models</li>
            <li><strong>Access issues:</strong> Coordinate with delivery team for alternative solutions</li>
            <li><strong>Scheduling conflicts:</strong> Contact TEKO for rescheduling options</li>
          </ul>

          <h2>Failed Delivery Attempts</h2>
          <p>
            TEKO Personal Transportation Vehicle delivery procedures for failed attempts:
          </p>
          <ul>
            <li><strong>First attempt:</strong> Delivery note left with redelivery instructions</li>
            <li><strong>Customer contact:</strong> Phone call to reschedule delivery appointment</li>
            <li><strong>Redelivery:</strong> Up to two additional delivery attempts at no charge</li>
            <li><strong>Holding period:</strong> PTV held at local facility for 5 business days</li>
            <li><strong>Return shipping:</strong> Items returned to TEKO after holding period expires</li>
          </ul>

          <h2>International Shipping</h2>
          <p>
            Currently, TEKO Personal Transportation Vehicle delivery is limited to the United States. 
            International shipping options are under development. Contact us for updates on international 
            availability and shipping timelines for your location.
          </p>

          <h2>Contact Delivery Support</h2>
          <p>
            For delivery scheduling, tracking, or support:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Delivery Support</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Saturday, 8AM - 8PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our delivery specialists are available to coordinate your Personal Transportation Vehicle delivery 
              and ensure a smooth experience.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
