import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, RotateCcw } from "lucide-react";

export default function ReturnPolicy() {
  return (
    <>
      <SEOHead
        title="Return Policy - TEKO Personal Transportation Vehicle"
        description="Learn about TEKO PTV's comprehensive return policy for Personal Transportation Vehicles. Contact 1-844-847-9438 for return assistance and support."
        keywords="TEKO return policy, PTV returns, Personal Transportation Vehicle returns, TEKO refund policy"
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
              <BreadcrumbPage>Return Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <RotateCcw className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Return Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-green-600 mr-2" />
              <span className="font-semibold text-green-800">Need to process a return?</span>
            </div>
            <p className="text-green-700">
              Contact TEKO Personal Transportation Vehicle support at{" "}
              <a href="tel:1-844-847-9438" className="text-green-600 font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              to initiate your return process and receive assistance.
            </p>
          </div>

          <h2>Return Window</h2>
          <p>
            TEKO Personal Transportation Vehicle offers a <strong>30-day return window</strong> from the date of delivery 
            for all PTV products. This generous timeframe allows customers to thoroughly test and evaluate their 
            Personal Transportation Vehicle to ensure it meets their mobility needs.
          </p>

          <h2>Eligible Items for Return</h2>
          <p>
            The following TEKO PTV products are eligible for return within the specified timeframe:
          </p>
          <ul>
            <li>All TEKO Personal Transportation Vehicle models in new, unused condition</li>
            <li>Original accessories and components included with the PTV</li>
            <li>Protective gear and safety equipment purchased with the vehicle</li>
            <li>Extended warranty packages (if unused)</li>
          </ul>

          <h2>Return Conditions</h2>
          <p>
            To be eligible for return, TEKO Personal Transportation Vehicle products must meet these conditions:
          </p>
          <ul>
            <li>Items must be in original condition with minimal signs of use (test rides are acceptable)</li>
            <li>All original packaging, documentation, and accessories must be included</li>
            <li>Products must not show excessive wear, damage, or modification</li>
            <li>Serial numbers and identification tags must remain intact and unaltered</li>
            <li>Battery systems must be properly maintained and show no signs of misuse</li>
          </ul>

          <h2>Return Process</h2>
          <p>
            To return your TEKO Personal Transportation Vehicle, follow these steps:
          </p>
          <ol>
            <li><strong>Contact Support:</strong> Call 1-844-847-9438 to initiate the return process</li>
            <li><strong>Return Authorization:</strong> Receive a Return Merchandise Authorization (RMA) number</li>
            <li><strong>Packaging:</strong> Securely package the PTV using original materials when possible</li>
            <li><strong>Inspection:</strong> TEKO technicians will inspect the returned Personal Transportation Vehicle</li>
            <li><strong>Processing:</strong> Returns are processed within 7-10 business days after inspection</li>
          </ol>

          <h2>Refund Information</h2>
          <p>
            TEKO Personal Transportation Vehicle refund policies:
          </p>
          <ul>
            <li>Full refunds are available for products returned in excellent condition</li>
            <li>Partial refunds may apply if the PTV shows excessive wear or missing components</li>
            <li>Original shipping charges are non-refundable unless the return is due to TEKO error</li>
            <li>Refunds are processed to the original payment method within 10-14 business days</li>
            <li>Financing customers will have their loan adjusted accordingly</li>
          </ul>

          <h2>Exchange Options</h2>
          <p>
            Customers may exchange their TEKO Personal Transportation Vehicle for:
          </p>
          <ul>
            <li>Different TEKO PTV model (price difference applies)</li>
            <li>Same model with different specifications or color</li>
            <li>Upgraded version with enhanced features</li>
            <li>Store credit for future TEKO purchases</li>
          </ul>

          <h2>Non-Returnable Items</h2>
          <p>
            The following items cannot be returned to TEKO Personal Transportation Vehicle:
          </p>
          <ul>
            <li>Personalized or custom-modified PTVs</li>
            <li>Products damaged due to misuse, accidents, or negligence</li>
            <li>Items returned after the 30-day window</li>
            <li>Products with missing or damaged serial numbers</li>
            <li>Consumable items such as replacement parts or maintenance supplies</li>
          </ul>

          <h2>Return Shipping</h2>
          <p>
            TEKO handles return shipping for Personal Transportation Vehicles through our specialized logistics network. 
            Due to the size and weight of PTV products, professional pickup service is arranged at no additional cost 
            for customers within our standard service areas.
          </p>

          <h2>Warranty vs. Returns</h2>
          <p>
            TEKO Personal Transportation Vehicle distinguishes between returns and warranty claims:
          </p>
          <ul>
            <li><strong>Returns:</strong> Customer choice to return a functioning PTV within 30 days</li>
            <li><strong>Warranty:</strong> Manufacturing defects or failures covered under product warranty</li>
            <li>Warranty issues are handled separately and may extend beyond the return window</li>
          </ul>

          <h2>Contact for Returns</h2>
          <p>
            For all return inquiries and processing, contact TEKO Personal Transportation Vehicle:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO PTV Returns Department</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Hours: Monday - Friday, 9AM - 6PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our return specialists are available to guide you through the process and ensure a smooth return experience.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
