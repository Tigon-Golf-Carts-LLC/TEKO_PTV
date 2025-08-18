import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone } from "lucide-react";

export default function TermsConditions() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions - TEKO Personal Transportation Vehicle"
        description="Read the complete Terms & Conditions for TEKO Personal Transportation Vehicle services. Contact TEKO at 1-844-847-9438 for questions about our terms of service."
        keywords="TEKO Terms Conditions, TEKO PTV terms, Personal Transportation Vehicle terms, TEKO agreement"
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
              <BreadcrumbPage>Terms & Conditions</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms & Conditions</h1>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-blue-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Questions about these terms?</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              for clarification on any terms or conditions.
            </p>
          </div>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using TEKO Personal Transportation Vehicle services, website, or products, you agree to be bound by these Terms & Conditions. 
            These terms apply to all users, customers, and visitors of TEKO PTV services. If you disagree with any part of these terms, 
            you may not access our services.
          </p>

          <h2>2. Description of Services</h2>
          <p>
            TEKO Personal Transportation Vehicle provides innovative personal mobility solutions including but not limited to:
          </p>
          <ul>
            <li>Personal Transportation Vehicle sales and leasing</li>
            <li>Maintenance and repair services for TEKO PTV products</li>
            <li>Customer support and technical assistance</li>
            <li>Training and certification programs for TEKO Personal Transportation Vehicles</li>
          </ul>

          <h2>3. User Responsibilities</h2>
          <p>
            Users of TEKO Personal Transportation Vehicle services must:
          </p>
          <ul>
            <li>Provide accurate and complete information when registering or purchasing</li>
            <li>Maintain the confidentiality of account credentials</li>
            <li>Use TEKO PTV products in accordance with manufacturer guidelines</li>
            <li>Comply with all applicable local, state, and federal laws and regulations</li>
            <li>Report any safety concerns or defects immediately to TEKO support</li>
          </ul>

          <h2>4. Product Warranties and Disclaimers</h2>
          <p>
            TEKO Personal Transportation Vehicle provides warranties on our products as specified in individual product documentation. 
            We disclaim all other warranties, express or implied, including but not limited to implied warranties of merchantability 
            and fitness for a particular purpose.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            TEKO PTV's liability is limited to the maximum extent permitted by law. We shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages arising from your use of our Personal Transportation Vehicles or services.
          </p>

          <h2>6. Privacy and Data Protection</h2>
          <p>
            Your privacy is important to TEKO Personal Transportation Vehicle. Please review our Privacy Policy to understand 
            how we collect, use, and protect your personal information in connection with our services.
          </p>

          <h2>7. Intellectual Property</h2>
          <p>
            All content, trademarks, and intellectual property related to TEKO Personal Transportation Vehicle remain the 
            exclusive property of TEKO PTV. Users may not reproduce, distribute, or create derivative works without written permission.
          </p>

          <h2>8. Modifications to Terms</h2>
          <p>
            TEKO reserves the right to modify these Terms & Conditions at any time. Changes will be effective immediately upon 
            posting to our website. Continued use of TEKO Personal Transportation Vehicle services constitutes acceptance of modified terms.
          </p>

          <h2>9. Termination</h2>
          <p>
            Either party may terminate the agreement at any time. TEKO PTV reserves the right to suspend or terminate access 
            to services for violation of these terms or for any reason deemed necessary for safety or legal compliance.
          </p>

          <h2>10. Contact Information</h2>
          <p>
            For questions about these Terms & Conditions or TEKO Personal Transportation Vehicle services, contact us:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Personal Transportation Vehicle</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Website: tekoptv.com</p>
          </div>
        </article>
      </div>
    </>
  );
}
