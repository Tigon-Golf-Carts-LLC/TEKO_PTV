import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Shield } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Privacy Policy explains how we protect your personal information. Contact 1-844-847-9438 for privacy-related questions and concerns."
        keywords="TEKO privacy policy, PTV privacy, Personal Transportation Vehicle data protection, TEKO data privacy"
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
              <BreadcrumbPage>Privacy Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Shield className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Privacy Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-blue-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Privacy Questions?</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              for any privacy-related questions or concerns.
            </p>
          </div>

          <h2>Our Commitment to Privacy</h2>
          <p>
            TEKO Personal Transportation Vehicle is committed to protecting your privacy and personal information. 
            This Privacy Policy explains how we collect, use, share, and protect information when you use our 
            Personal Transportation Vehicle products and services.
          </p>

          <h2>Information We Collect</h2>
          <p>
            TEKO PTV collects information to provide better service and improve our Personal Transportation Vehicle offerings:
          </p>

          <h3>Personal Information</h3>
          <ul>
            <li>Name, address, phone number, and email address</li>
            <li>Payment information and billing details</li>
            <li>Driver's license information and identity verification</li>
            <li>Emergency contact information</li>
            <li>Service history and maintenance records for your TEKO PTV</li>
          </ul>

          <h3>Vehicle Data</h3>
          <ul>
            <li>TEKO Personal Transportation Vehicle performance metrics</li>
            <li>Battery usage and charging patterns</li>
            <li>Diagnostic information and error codes</li>
            <li>GPS location data (when enabled)</li>
            <li>Usage statistics and travel patterns</li>
          </ul>

          <h3>Technical Information</h3>
          <ul>
            <li>Device identifiers and mobile app usage data</li>
            <li>Website interaction data and cookies</li>
            <li>Network and connection information</li>
            <li>Software version and update information</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>
            TEKO Personal Transportation Vehicle uses collected information for:
          </p>
          <ul>
            <li><strong>Service Delivery:</strong> Processing orders, deliveries, and customer support</li>
            <li><strong>Safety & Maintenance:</strong> Monitoring PTV performance and scheduling maintenance</li>
            <li><strong>Product Improvement:</strong> Enhancing Personal Transportation Vehicle features and performance</li>
            <li><strong>Communication:</strong> Sending updates, recalls, and important safety information</li>
            <li><strong>Legal Compliance:</strong> Meeting regulatory requirements and safety standards</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            TEKO PTV shares information only in limited circumstances:
          </p>
          <ul>
            <li><strong>Service Providers:</strong> Authorized partners who help deliver TEKO services</li>
            <li><strong>Safety Requirements:</strong> Emergency responders when necessary for safety</li>
            <li><strong>Legal Obligations:</strong> When required by law or legal process</li>
            <li><strong>Business Transfers:</strong> In connection with corporate transactions</li>
          </ul>
          <p>
            We never sell your personal information to third parties for marketing purposes.
          </p>

          <h2>Data Protection Measures</h2>
          <p>
            TEKO Personal Transportation Vehicle implements robust security measures:
          </p>
          <ul>
            <li>Industry-standard encryption for data transmission and storage</li>
            <li>Secure data centers with restricted access controls</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Employee training on data protection and privacy practices</li>
            <li>Multi-factor authentication for system access</li>
          </ul>

          <h2>Your Privacy Rights</h2>
          <p>
            You have important rights regarding your personal information:
          </p>
          <ul>
            <li><strong>Access:</strong> Request a copy of your personal data we maintain</li>
            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)</li>
            <li><strong>Portability:</strong> Obtain your data in a structured, machine-readable format</li>
            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
          </ul>

          <h2>Location Data and GPS</h2>
          <p>
            TEKO Personal Transportation Vehicle may collect location data to:
          </p>
          <ul>
            <li>Provide navigation and route optimization</li>
            <li>Assist with theft recovery and security</li>
            <li>Offer location-based services and support</li>
            <li>Analyze traffic patterns and improve service</li>
          </ul>
          <p>
            You can disable location tracking through your TEKO PTV settings, though this may limit certain features.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            TEKO Personal Transportation Vehicle services are not intended for children under 16. 
            We do not knowingly collect personal information from children without parental consent. 
            If we become aware of such collection, we will delete the information immediately.
          </p>

          <h2>International Data Transfers</h2>
          <p>
            TEKO PTV may transfer your information internationally to provide our services. 
            We ensure appropriate safeguards are in place to protect your information during such transfers, 
            including compliance with applicable data protection laws.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain your information only as long as necessary for:
          </p>
          <ul>
            <li>Providing TEKO Personal Transportation Vehicle services</li>
            <li>Meeting legal and regulatory requirements</li>
            <li>Resolving disputes and enforcing agreements</li>
            <li>Ensuring product safety and security</li>
          </ul>

          <h2>Updates to This Policy</h2>
          <p>
            TEKO may update this Privacy Policy periodically. We will notify you of material changes through 
            our website, mobile app, or direct communication. Your continued use of TEKO Personal Transportation 
            Vehicle services after changes indicates acceptance of the updated policy.
          </p>

          <h2>Contact Information</h2>
          <p>
            For privacy questions or to exercise your rights, contact TEKO:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Privacy Office</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Website: tekoptv.com</p>
            <p>Hours: Monday - Friday, 9AM - 6PM EST</p>
            <p className="text-sm text-gray-600 mt-3">
              Our privacy team is available to address your concerns and help you understand your rights.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
