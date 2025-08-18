import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, AlertTriangle } from "lucide-react";

export default function CorrectionsPolicy() {
  return (
    <>
      <SEOHead
        title="Corrections Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Corrections Policy for addressing errors, inaccuracies, and information updates for Personal Transportation Vehicle content. Contact 1-844-847-9438 to report corrections."
        keywords="TEKO corrections policy, PTV error reporting, Personal Transportation Vehicle corrections, TEKO accuracy"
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
              <BreadcrumbPage>Corrections Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <AlertTriangle className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Corrections Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-red-600 mr-2" />
              <span className="font-semibold text-red-800">Report Errors or Inaccuracies</span>
            </div>
            <p className="text-red-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-847-9438" className="text-red-600 font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              to report errors, inaccuracies, or request corrections to published information.
            </p>
          </div>

          <h2>Corrections Policy Overview</h2>
          <p>
            TEKO Personal Transportation Vehicle is committed to maintaining accurate, current, and reliable information 
            across all our communications, documentation, and published materials. This Corrections Policy establishes 
            procedures for identifying, reporting, and correcting errors in TEKO PTV content to ensure the highest 
            standards of accuracy and transparency.
          </p>

          <h2>Scope of Corrections</h2>

          <h3>Technical Documentation</h3>
          <ul>
            <li><strong>Product Specifications:</strong> Corrections to Personal Transportation Vehicle technical data</li>
            <li><strong>Performance Metrics:</strong> Updates to speed, range, and capability information</li>
            <li><strong>Safety Information:</strong> Critical corrections to safety guidelines and warnings</li>
            <li><strong>Operation Manuals:</strong> Corrections to user guides and instruction materials</li>
            <li><strong>Maintenance Procedures:</strong> Updates to service and maintenance documentation</li>
          </ul>

          <h3>Marketing and Communications</h3>
          <ul>
            <li><strong>Product Claims:</strong> Corrections to marketing claims and product descriptions</li>
            <li><strong>Pricing Information:</strong> Updates to pricing, availability, and promotional details</li>
            <li><strong>Press Releases:</strong> Corrections to official announcements and media materials</li>
            <li><strong>Website Content:</strong> Updates to tekoptv.com information and resources</li>
            <li><strong>Social Media:</strong> Corrections to social media posts and communications</li>
          </ul>

          <h3>Legal and Regulatory Information</h3>
          <ul>
            <li><strong>Policy Documents:</strong> Updates to terms, conditions, and policy statements</li>
            <li><strong>Compliance Information:</strong> Corrections to regulatory and certification details</li>
            <li><strong>Warranty Terms:</strong> Updates to warranty coverage and conditions</li>
            <li><strong>Legal Disclaimers:</strong> Corrections to legal notices and disclaimers</li>
          </ul>

          <h2>Types of Corrections</h2>

          <h3>Factual Errors</h3>
          <ul>
            <li><strong>Technical Inaccuracies:</strong> Incorrect specifications, measurements, or performance data</li>
            <li><strong>Typographical Errors:</strong> Spelling, grammar, and formatting mistakes</li>
            <li><strong>Date and Time Errors:</strong> Incorrect dates, times, or scheduling information</li>
            <li><strong>Contact Information:</strong> Outdated phone numbers, addresses, or contact details</li>
          </ul>

          <h3>Clarifications</h3>
          <ul>
            <li><strong>Ambiguous Statements:</strong> Unclear or confusing language requiring clarification</li>
            <li><strong>Missing Context:</strong> Information requiring additional context or explanation</li>
            <li><strong>Incomplete Information:</strong> Partial information that needs completion</li>
            <li><strong>Misleading Content:</strong> Content that could be misinterpreted or misunderstood</li>
          </ul>

          <h3>Updates and Revisions</h3>
          <ul>
            <li><strong>Product Changes:</strong> Updates reflecting product modifications or improvements</li>
            <li><strong>Policy Changes:</strong> Revisions to company policies and procedures</li>
            <li><strong>Regulatory Updates:</strong> Changes due to new regulations or compliance requirements</li>
            <li><strong>Technology Updates:</strong> Information updates for software or firmware changes</li>
          </ul>

          <h2>Reporting Procedures</h2>

          <h3>How to Report Corrections</h3>
          <ul>
            <li><strong>Phone Reporting:</strong> Call 1-844-847-9438 to speak with corrections specialists</li>
            <li><strong>Email Submissions:</strong> Send detailed correction requests to designated email addresses</li>
            <li><strong>Online Forms:</strong> Use correction request forms available on tekoptv.com</li>
            <li><strong>Direct Contact:</strong> Contact relevant department personnel directly</li>
          </ul>

          <h3>Required Information for Corrections</h3>
          <ul>
            <li><strong>Source Location:</strong> Specific location of error (webpage, document, publication)</li>
            <li><strong>Error Description:</strong> Clear description of the inaccuracy or error</li>
            <li><strong>Correct Information:</strong> Accurate information to replace the error</li>
            <li><strong>Supporting Evidence:</strong> Documentation or sources supporting the correction</li>
            <li><strong>Contact Information:</strong> Reporter's contact details for follow-up</li>
          </ul>

          <h2>Correction Review Process</h2>

          <h3>Initial Assessment</h3>
          <ul>
            <li><strong>Receipt Confirmation:</strong> Acknowledgment of correction request within 24 hours</li>
            <li><strong>Preliminary Review:</strong> Initial assessment of reported error or inaccuracy</li>
            <li><strong>Priority Classification:</strong> Categorization based on severity and impact</li>
            <li><strong>Assignment:</strong> Routing to appropriate department or specialist</li>
          </ul>

          <h3>Verification and Investigation</h3>
          <ul>
            <li><strong>Fact Checking:</strong> Verification of reported error against authoritative sources</li>
            <li><strong>Expert Review:</strong> Technical or subject matter expert evaluation</li>
            <li><strong>Impact Assessment:</strong> Evaluation of error impact on customers and operations</li>
            <li><strong>Solution Development:</strong> Development of appropriate correction or clarification</li>
          </ul>

          <h2>Correction Implementation</h2>

          <h3>Immediate Actions</h3>
          <ul>
            <li><strong>Critical Safety Issues:</strong> Immediate correction of safety-related errors</li>
            <li><strong>High-Impact Errors:</strong> Rapid correction of significant inaccuracies</li>
            <li><strong>Website Updates:</strong> Real-time corrections to online content</li>
            <li><strong>Communication Alerts:</strong> Immediate notification to affected parties</li>
          </ul>

          <h3>Standard Corrections</h3>
          <ul>
            <li><strong>Content Updates:</strong> Systematic correction of identified errors</li>
            <li><strong>Version Control:</strong> Proper versioning and tracking of corrected documents</li>
            <li><strong>Distribution Updates:</strong> Ensuring corrections reach all relevant audiences</li>
            <li><strong>Archive Management:</strong> Proper handling of outdated or incorrect materials</li>
          </ul>

          <h2>Timeline and Response Standards</h2>

          <h3>Priority Response Times</h3>
          <ul>
            <li><strong>Critical Safety Issues:</strong> Immediate response within 2 hours</li>
            <li><strong>High Priority Errors:</strong> Response within 24 hours</li>
            <li><strong>Standard Corrections:</strong> Response within 3-5 business days</li>
            <li><strong>Minor Updates:</strong> Response within 7-10 business days</li>
          </ul>

          <h3>Implementation Timeframes</h3>
          <ul>
            <li><strong>Emergency Corrections:</strong> Implementation within 24 hours</li>
            <li><strong>Standard Corrections:</strong> Implementation within 5-10 business days</li>
            <li><strong>Complex Updates:</strong> Implementation timeline communicated upon assessment</li>
            <li><strong>Systemic Changes:</strong> Coordinated implementation across all affected materials</li>
          </ul>

          <h2>Notification and Communication</h2>

          <h3>Correction Notifications</h3>
          <ul>
            <li><strong>Reporter Updates:</strong> Status updates provided to correction reporters</li>
            <li><strong>Affected Parties:</strong> Notification to customers and stakeholders when relevant</li>
            <li><strong>Public Notices:</strong> Public correction notices for significant errors</li>
            <li><strong>Media Updates:</strong> Press corrections for media-related errors</li>
          </ul>

          <h3>Transparency Measures</h3>
          <ul>
            <li><strong>Correction Logs:</strong> Maintenance of correction history and tracking</li>
            <li><strong>Public Access:</strong> Available correction records for significant updates</li>
            <li><strong>Acknowledgment:</strong> Recognition of individuals who report corrections</li>
            <li><strong>Process Transparency:</strong> Clear communication about correction procedures</li>
          </ul>

          <h2>Quality Assurance and Prevention</h2>

          <h3>Proactive Measures</h3>
          <ul>
            <li><strong>Regular Audits:</strong> Systematic review of published materials for accuracy</li>
            <li><strong>Expert Review:</strong> Subject matter expert review before publication</li>
            <li><strong>Version Control:</strong> Strict version management for all published content</li>
            <li><strong>Update Procedures:</strong> Standardized procedures for content updates</li>
          </ul>

          <h3>Training and Education</h3>
          <ul>
            <li><strong>Staff Training:</strong> Regular training on accuracy and correction procedures</li>
            <li><strong>Quality Standards:</strong> Clear standards for content creation and review</li>
            <li><strong>Correction Awareness:</strong> Education about the importance of accuracy</li>
            <li><strong>Continuous Improvement:</strong> Ongoing refinement of correction processes</li>
          </ul>

          <h2>Legal and Regulatory Considerations</h2>

          <h3>Compliance Requirements</h3>
          <ul>
            <li><strong>Regulatory Corrections:</strong> Mandatory corrections for compliance violations</li>
            <li><strong>Safety Notifications:</strong> Required notifications for safety-related corrections</li>
            <li><strong>Consumer Protection:</strong> Corrections to protect consumer interests</li>
            <li><strong>Industry Standards:</strong> Adherence to industry correction standards</li>
          </ul>

          <h3>Documentation and Records</h3>
          <ul>
            <li><strong>Correction Records:</strong> Comprehensive documentation of all corrections</li>
            <li><strong>Legal Compliance:</strong> Records maintained for legal and regulatory requirements</li>
            <li><strong>Audit Trail:</strong> Clear audit trail for correction activities</li>
            <li><strong>Retention Policies:</strong> Appropriate retention of correction documentation</li>
          </ul>

          <h2>Contact Corrections Team</h2>
          <p>
            To report errors, request corrections, or inquire about correction procedures:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Corrections Department</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Hours: Monday - Friday, 9AM - 6PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our corrections specialists are committed to maintaining accuracy in all TEKO Personal Transportation 
              Vehicle communications and will promptly address any reported errors or inaccuracies.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
