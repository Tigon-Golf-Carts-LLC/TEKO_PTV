import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Shield } from "lucide-react";

export default function EthicsPolicy() {
  return (
    <>
      <SEOHead
        title="Ethics Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Ethics Policy outlining ethical standards, conduct guidelines, and integrity principles for Personal Transportation Vehicle operations with unwavering commitment. Call 1-844-844-6638."
        keywords="TEKO ethics policy, PTV business ethics, Personal Transportation Vehicle integrity, TEKO conduct standards"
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
              <BreadcrumbPage>Ethics Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Shield className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Ethics Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-blue-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Ethics Questions or Concerns</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              for ethics guidance, reporting concerns, or policy clarification.
            </p>
          </div>

          <h2>Ethics and Integrity Foundation</h2>
          <p>
            TEKO Personal Transportation Vehicle is built upon a foundation of unwavering ethical principles and integrity. 
            Our Ethics Policy establishes the standards of conduct that guide all aspects of our business operations, 
            from product development and customer service to employee relations and community engagement. We are committed 
            to maintaining the highest ethical standards in advancing personal transportation technology.
          </p>

          <h2>Core Ethical Principles</h2>

          <h3>Integrity and Honesty</h3>
          <ul>
            <li><strong>Truthful Communication:</strong> Honest and transparent communication in all business dealings</li>
            <li><strong>Promise Keeping:</strong> Honoring commitments made to customers, employees, and partners</li>
            <li><strong>Accurate Representation:</strong> Truthful representation of TEKO PTV capabilities and limitations</li>
            <li><strong>Financial Integrity:</strong> Accurate and transparent financial reporting and practices</li>
          </ul>

          <h3>Respect and Fairness</h3>
          <ul>
            <li><strong>Equal Treatment:</strong> Fair treatment of all individuals regardless of background</li>
            <li><strong>Dignity and Respect:</strong> Treating all people with dignity and respect</li>
            <li><strong>Fair Competition:</strong> Competing fairly and ethically in the marketplace</li>
            <li><strong>Customer Focus:</strong> Putting customer interests and safety first</li>
          </ul>

          <h3>Responsibility and Accountability</h3>
          <ul>
            <li><strong>Personal Responsibility:</strong> Taking ownership of actions and decisions</li>
            <li><strong>Corporate Accountability:</strong> Accountability for company actions and impacts</li>
            <li><strong>Environmental Stewardship:</strong> Responsibility for environmental impact</li>
            <li><strong>Social Responsibility:</strong> Contributing positively to society and communities</li>
          </ul>

          <h2>Employee Conduct Standards</h2>

          <h3>Professional Behavior</h3>
          <ul>
            <li><strong>Professional Excellence:</strong> Maintaining high standards of professional performance</li>
            <li><strong>Continuous Learning:</strong> Commitment to ongoing skill and knowledge development</li>
            <li><strong>Collaboration:</strong> Working effectively and respectfully with colleagues</li>
            <li><strong>Innovation:</strong> Encouraging creative solutions while maintaining ethical boundaries</li>
          </ul>

          <h3>Workplace Conduct</h3>
          <ul>
            <li><strong>Respectful Environment:</strong> Creating and maintaining a respectful workplace</li>
            <li><strong>Harassment Prevention:</strong> Zero tolerance for harassment or discriminatory behavior</li>
            <li><strong>Safety Commitment:</strong> Prioritizing safety in all work activities</li>
            <li><strong>Confidentiality:</strong> Protecting confidential and proprietary information</li>
          </ul>

          <h2>Business Ethics and Practices</h2>

          <h3>Customer Relations</h3>
          <ul>
            <li><strong>Customer Safety:</strong> Prioritizing customer safety above all other considerations</li>
            <li><strong>Product Quality:</strong> Delivering Personal Transportation Vehicles that meet quality standards</li>
            <li><strong>Service Excellence:</strong> Providing exceptional customer service and support</li>
            <li><strong>Fair Pricing:</strong> Transparent and fair pricing practices</li>
          </ul>

          <h3>Supplier and Partner Relations</h3>
          <ul>
            <li><strong>Ethical Sourcing:</strong> Working only with suppliers who meet ethical standards</li>
            <li><strong>Fair Dealing:</strong> Honest and fair treatment of all suppliers and partners</li>
            <li><strong>Contract Integrity:</strong> Honoring contractual obligations and agreements</li>
            <li><strong>Sustainable Partnerships:</strong> Building long-term, mutually beneficial relationships</li>
          </ul>

          <h3>Competitive Practices</h3>
          <ul>
            <li><strong>Fair Competition:</strong> Competing based on merit and innovation</li>
            <li><strong>Respect for Competitors:</strong> Avoiding disparagement or unfair competitive practices</li>
            <li><strong>Intellectual Property:</strong> Respecting intellectual property rights of others</li>
            <li><strong>Market Integrity:</strong> Contributing to fair and open market practices</li>
          </ul>

          <h2>Conflicts of Interest</h2>

          <h3>Identifying Conflicts</h3>
          <ul>
            <li><strong>Personal Interests:</strong> Situations where personal interests may conflict with TEKO interests</li>
            <li><strong>Financial Conflicts:</strong> Financial interests that could influence business decisions</li>
            <li><strong>Relationship Conflicts:</strong> Personal relationships that could create bias or unfairness</li>
            <li><strong>Outside Activities:</strong> External activities that could conflict with TEKO duties</li>
          </ul>

          <h3>Managing Conflicts</h3>
          <ul>
            <li><strong>Disclosure Requirements:</strong> Mandatory disclosure of potential conflicts of interest</li>
            <li><strong>Recusal Procedures:</strong> Removing oneself from conflicted decision-making</li>
            <li><strong>Management Review:</strong> Supervisor review and guidance on conflict situations</li>
            <li><strong>Documentation:</strong> Proper documentation of conflict disclosure and resolution</li>
          </ul>

          <h2>Financial Ethics and Compliance</h2>

          <h3>Financial Reporting</h3>
          <ul>
            <li><strong>Accurate Records:</strong> Maintaining accurate and complete financial records</li>
            <li><strong>Transparent Reporting:</strong> Honest and transparent financial reporting</li>
            <li><strong>Regulatory Compliance:</strong> Compliance with all applicable financial regulations</li>
            <li><strong>Audit Cooperation:</strong> Full cooperation with internal and external audits</li>
          </ul>

          <h3>Anti-Corruption Measures</h3>
          <ul>
            <li><strong>Bribery Prevention:</strong> Strict prohibition against bribery and corruption</li>
            <li><strong>Gift Policies:</strong> Clear guidelines on acceptable gifts and entertainment</li>
            <li><strong>Political Activities:</strong> Appropriate separation of personal political activities</li>
            <li><strong>Government Relations:</strong> Ethical conduct in all government interactions</li>
          </ul>

          <h2>Technology and Data Ethics</h2>

          <h3>Data Privacy and Protection</h3>
          <ul>
            <li><strong>Privacy Respect:</strong> Respecting customer and employee privacy rights</li>
            <li><strong>Data Security:</strong> Protecting personal and sensitive data from unauthorized access</li>
            <li><strong>Consent Practices:</strong> Obtaining appropriate consent for data collection and use</li>
            <li><strong>Data Minimization:</strong> Collecting only necessary data for legitimate purposes</li>
          </ul>

          <h3>Technology Development Ethics</h3>
          <ul>
            <li><strong>Safety by Design:</strong> Prioritizing safety in Personal Transportation Vehicle technology</li>
            <li><strong>Accessibility:</strong> Ensuring technology is accessible to diverse users</li>
            <li><strong>Environmental Impact:</strong> Considering environmental impact in technology decisions</li>
            <li><strong>Ethical AI:</strong> Responsible development and deployment of artificial intelligence</li>
          </ul>

          <h2>Environmental and Social Responsibility</h2>

          <h3>Environmental Stewardship</h3>
          <ul>
            <li><strong>Sustainable Practices:</strong> Implementing environmentally sustainable business practices</li>
            <li><strong>Resource Conservation:</strong> Efficient use of natural resources and materials</li>
            <li><strong>Pollution Prevention:</strong> Minimizing environmental pollution and waste</li>
            <li><strong>Climate Action:</strong> Contributing to climate change mitigation efforts</li>
          </ul>

          <h3>Community Engagement</h3>
          <ul>
            <li><strong>Community Support:</strong> Supporting local communities where TEKO operates</li>
            <li><strong>Social Impact:</strong> Considering social impact in business decisions</li>
            <li><strong>Charitable Activities:</strong> Supporting charitable causes and community initiatives</li>
            <li><strong>Volunteer Participation:</strong> Encouraging employee volunteer participation</li>
          </ul>

          <h2>Ethics Reporting and Whistleblower Protection</h2>

          <h3>Reporting Mechanisms</h3>
          <ul>
            <li><strong>Multiple Channels:</strong> Various options for reporting ethical concerns</li>
            <li><strong>Anonymous Reporting:</strong> Anonymous reporting options available</li>
            <li><strong>Open Door Policy:</strong> Management accessibility for ethics discussions</li>
            <li><strong>External Reporting:</strong> Options for reporting to external ethics hotlines</li>
          </ul>

          <h3>Whistleblower Protection</h3>
          <ul>
            <li><strong>Retaliation Prevention:</strong> Strong protections against retaliation</li>
            <li><strong>Confidentiality:</strong> Maintaining confidentiality of reporting individuals</li>
            <li><strong>Investigation Process:</strong> Fair and thorough investigation of reported concerns</li>
            <li><strong>Support Services:</strong> Support and resources for individuals reporting concerns</li>
          </ul>

          <h2>Ethics Training and Education</h2>

          <h3>Training Programs</h3>
          <ul>
            <li><strong>Ethics Orientation:</strong> Comprehensive ethics training for new employees</li>
            <li><strong>Regular Updates:</strong> Ongoing ethics education and policy updates</li>
            <li><strong>Role-Specific Training:</strong> Specialized ethics training for different roles</li>
            <li><strong>Leadership Development:</strong> Enhanced ethics training for management positions</li>
          </ul>

          <h3>Awareness and Communication</h3>
          <ul>
            <li><strong>Policy Communication:</strong> Regular communication of ethics policies and updates</li>
            <li><strong>Case Studies:</strong> Real-world case studies for ethics education</li>
            <li><strong>Discussion Forums:</strong> Opportunities for ethics discussion and questions</li>
            <li><strong>Recognition Programs:</strong> Recognition for exemplary ethical behavior</li>
          </ul>

          <h2>Enforcement and Accountability</h2>

          <h3>Investigation Procedures</h3>
          <ul>
            <li><strong>Prompt Investigation:</strong> Quick response to ethics concerns and complaints</li>
            <li><strong>Fair Process:</strong> Impartial and thorough investigation procedures</li>
            <li><strong>Due Process:</strong> Fair treatment for all parties involved in investigations</li>
            <li><strong>Documentation:</strong> Proper documentation of investigation processes and outcomes</li>
          </ul>

          <h3>Disciplinary Actions</h3>
          <ul>
            <li><strong>Appropriate Consequences:</strong> Disciplinary actions proportionate to ethics violations</li>
            <li><strong>Consistent Application:</strong> Fair and consistent enforcement of ethics standards</li>
            <li><strong>Corrective Measures:</strong> Focus on correction and prevention of future violations</li>
            <li><strong>Appeal Process:</strong> Fair appeal process for disciplinary decisions</li>
          </ul>

          <h2>Contact Ethics Office</h2>
          <p>
            For ethics guidance, reporting concerns, or policy questions:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Ethics Office</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Friday, 9AM - 6PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our ethics team is available to provide guidance, address concerns, and ensure TEKO Personal 
              Transportation Vehicle maintains the highest standards of ethical conduct in all operations.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
