import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, FileText } from "lucide-react";

export default function PublishingPolicy() {
  return (
    <>
      <SEOHead
        title="Publishing Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Publishing Policy for content, media, and information sharing about Personal Transportation Vehicles. Contact 1-844-847-9438 for publishing guidelines."
        keywords="TEKO publishing policy, PTV content policy, Personal Transportation Vehicle media, TEKO content guidelines"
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
              <BreadcrumbPage>Publishing Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <FileText className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Publishing Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-purple-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Publishing Questions?</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              for content publishing guidelines and permissions.
            </p>
          </div>

          <h2>Publishing Policy Overview</h2>
          <p>
            TEKO Personal Transportation Vehicle maintains high standards for published content related to our products, 
            services, and brand. This Publishing Policy governs all content creation, distribution, and publication 
            involving TEKO PTV products, ensuring accuracy, safety, and brand consistency.
          </p>

          <h2>Content Categories</h2>

          <h3>Official TEKO Content</h3>
          <ul>
            <li><strong>Product Documentation:</strong> Technical specifications and user manuals for Personal Transportation Vehicles</li>
            <li><strong>Safety Information:</strong> Official safety guidelines and operational procedures</li>
            <li><strong>Marketing Materials:</strong> Authorized promotional content and brand messaging</li>
            <li><strong>Press Releases:</strong> Official company announcements and news</li>
            <li><strong>Educational Content:</strong> Training materials and certification resources</li>
          </ul>

          <h3>Third-Party Content</h3>
          <ul>
            <li><strong>Media Coverage:</strong> News articles and journalistic content about TEKO PTV</li>
            <li><strong>User-Generated Content:</strong> Customer reviews, testimonials, and experiences</li>
            <li><strong>Partner Content:</strong> Authorized dealer and partner communications</li>
            <li><strong>Social Media:</strong> Content shared on social platforms</li>
          </ul>

          <h2>Content Standards and Guidelines</h2>

          <h3>Accuracy Requirements</h3>
          <ul>
            <li>All technical information must be verified by TEKO engineers</li>
            <li>Performance claims must be substantiated with testing data</li>
            <li>Safety information must reflect current TEKO recommendations</li>
            <li>Product features and specifications must be current and accurate</li>
          </ul>

          <h3>Safety Considerations</h3>
          <ul>
            <li>Content must not encourage unsafe use of Personal Transportation Vehicles</li>
            <li>All safety warnings and disclaimers must be prominently featured</li>
            <li>Modifications or alterations to TEKO PTVs must be clearly discouraged</li>
            <li>Age restrictions and operator requirements must be clearly stated</li>
          </ul>

          <h3>Brand Compliance</h3>
          <ul>
            <li>TEKO logo and branding elements must be used according to brand guidelines</li>
            <li>Product names and trademarks must be used correctly</li>
            <li>Visual identity standards must be maintained across all content</li>
            <li>Unauthorized modifications to TEKO branding are prohibited</li>
          </ul>

          <h2>Authorization and Approval Process</h2>

          <h3>Internal Content</h3>
          <ul>
            <li><strong>Technical Review:</strong> Engineering team approval for technical content</li>
            <li><strong>Legal Review:</strong> Legal department review for compliance and liability</li>
            <li><strong>Marketing Approval:</strong> Brand consistency and messaging alignment</li>
            <li><strong>Executive Sign-off:</strong> Senior management approval for major publications</li>
          </ul>

          <h3>External Content</h3>
          <ul>
            <li><strong>Media Requests:</strong> Press kit materials and interview coordination</li>
            <li><strong>Partner Content:</strong> Pre-approval required for dealer and partner publications</li>
            <li><strong>Licensing Agreements:</strong> Formal agreements for commercial use of TEKO content</li>
            <li><strong>User Guidelines:</strong> Terms of use for customer-generated content</li>
          </ul>

          <h2>Prohibited Content</h2>
          <p>
            The following content is strictly prohibited in relation to TEKO Personal Transportation Vehicles:
          </p>
          <ul>
            <li><strong>Safety Violations:</strong> Content promoting unsafe or illegal PTV operation</li>
            <li><strong>Modifications:</strong> Instructions for unauthorized vehicle modifications</li>
            <li><strong>False Claims:</strong> Inaccurate performance or capability statements</li>
            <li><strong>Competitive Disparagement:</strong> Unfair comparison or criticism of competitors</li>
            <li><strong>Confidential Information:</strong> Proprietary or confidential TEKO information</li>
            <li><strong>Harmful Content:</strong> Content that could damage TEKO's reputation or business</li>
          </ul>

          <h2>Media Relations and Press Guidelines</h2>

          <h3>Media Inquiries</h3>
          <ul>
            <li>All media requests must be directed through TEKO's official press contact</li>
            <li>Authorized spokespersons will be designated for media interviews</li>
            <li>Press materials and fact sheets are available upon request</li>
            <li>Media demonstrations may be arranged with advance coordination</li>
          </ul>

          <h3>Press Release Distribution</h3>
          <ul>
            <li><strong>Timing:</strong> Coordinated release timing for maximum impact</li>
            <li><strong>Distribution:</strong> Professional distribution through established channels</li>
            <li><strong>Follow-up:</strong> Media relations team available for questions and interviews</li>
            <li><strong>Archival:</strong> All press releases archived on TEKO website</li>
          </ul>

          <h2>Digital Content and Social Media</h2>

          <h3>Website Content</h3>
          <ul>
            <li><strong>Official Website:</strong> tekoptv.com serves as primary content hub</li>
            <li><strong>Technical Documentation:</strong> Comprehensive product information and support</li>
            <li><strong>Regular Updates:</strong> Content maintained with current information</li>
            <li><strong>SEO Optimization:</strong> Search-optimized for Personal Transportation Vehicle topics</li>
          </ul>

          <h3>Social Media Guidelines</h3>
          <ul>
            <li><strong>Official Accounts:</strong> Verified TEKO social media presence</li>
            <li><strong>Content Calendar:</strong> Planned content strategy and posting schedule</li>
            <li><strong>Community Guidelines:</strong> Rules for user interaction and commenting</li>
            <li><strong>Crisis Management:</strong> Procedures for addressing negative content or issues</li>
          </ul>

          <h2>User-Generated Content Policy</h2>

          <h3>Customer Content</h3>
          <ul>
            <li><strong>Reviews and Testimonials:</strong> Authentic customer experiences encouraged</li>
            <li><strong>Photo and Video Sharing:</strong> Guidelines for sharing TEKO PTV content</li>
            <li><strong>Contest Participation:</strong> Terms for user-generated content contests</li>
            <li><strong>Content Rights:</strong> Usage rights for customer-submitted content</li>
          </ul>

          <h3>Community Guidelines</h3>
          <ul>
            <li>Respectful and constructive communication required</li>
            <li>Factual information and honest experiences encouraged</li>
            <li>Promotional or commercial content must be disclosed</li>
            <li>Harassment, spam, or inappropriate content will be removed</li>
          </ul>

          <h2>Educational and Training Materials</h2>

          <h3>Training Content</h3>
          <ul>
            <li><strong>Certification Programs:</strong> Official TEKO operator certification materials</li>
            <li><strong>Safety Training:</strong> Comprehensive safety education resources</li>
            <li><strong>Technical Training:</strong> Maintenance and service training documentation</li>
            <li><strong>Dealer Education:</strong> Sales and service training for authorized dealers</li>
          </ul>

          <h3>Educational Partnerships</h3>
          <ul>
            <li><strong>Academic Institutions:</strong> Curriculum development for transportation programs</li>
            <li><strong>Research Partnerships:</strong> Collaborative content for research publications</li>
            <li><strong>Industry Associations:</strong> Joint content with transportation industry groups</li>
            <li><strong>Certification Bodies:</strong> Materials for professional certification programs</li>
          </ul>

          <h2>Content Monitoring and Enforcement</h2>

          <h3>Monitoring Procedures</h3>
          <ul>
            <li><strong>Regular Audits:</strong> Periodic review of published content for compliance</li>
            <li><strong>Automated Monitoring:</strong> Tools to track TEKO brand mentions online</li>
            <li><strong>Feedback Channels:</strong> Methods for reporting policy violations</li>
            <li><strong>Response Protocols:</strong> Procedures for addressing non-compliant content</li>
          </ul>

          <h3>Enforcement Actions</h3>
          <ul>
            <li><strong>Content Removal:</strong> Requests for removal of violating content</li>
            <li><strong>Legal Action:</strong> Legal remedies for serious violations</li>
            <li><strong>Account Restrictions:</strong> Limitations on access to TEKO resources</li>
            <li><strong>License Revocation:</strong> Termination of content usage rights</li>
          </ul>

          <h2>Contact Publishing Department</h2>
          <p>
            For publishing guidelines, content approval, or questions:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Publishing Department</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Hours: Monday - Friday, 9AM - 5PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our publishing team can provide guidelines, approve content, and assist with media relations 
              for Personal Transportation Vehicle related publications.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
