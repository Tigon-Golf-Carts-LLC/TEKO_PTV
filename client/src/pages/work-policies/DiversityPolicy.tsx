import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, Users } from "lucide-react";

export default function DiversityPolicy() {
  return (
    <>
      <SEOHead
        title="Diversity Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Diversity Policy promoting inclusion, equality, and diverse workforce in Personal Transportation Vehicle industry with innovative opportunities. Call 1-844-844-6638."
        keywords="TEKO diversity policy, PTV workplace diversity, Personal Transportation Vehicle inclusion, TEKO equality"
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
              <BreadcrumbPage>Diversity Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <Users className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Diversity Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-purple-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Diversity and Inclusion Questions</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              for information about our diversity initiatives and inclusion programs.
            </p>
          </div>

          <h2>Our Commitment to Diversity and Inclusion</h2>
          <p>
            TEKO Personal Transportation Vehicle is committed to fostering a diverse, inclusive, and equitable workplace 
            where all employees, customers, and partners are valued, respected, and empowered to contribute their best. 
            We believe that diversity drives innovation, enhances creativity, and strengthens our ability to develop 
            revolutionary Personal Transportation Vehicle solutions for all communities.
          </p>

          <h2>Diversity and Inclusion Vision</h2>
          <p>
            Our vision is to create a workplace culture where every individual feels valued for their unique perspectives, 
            experiences, and contributions. TEKO PTV strives to reflect the diversity of the communities we serve through 
            our workforce, leadership, supplier partnerships, and customer engagement. We are committed to breaking down 
            barriers and creating opportunities for all people to participate in the future of personal transportation.
          </p>

          <h2>Scope of Diversity Commitment</h2>

          <h3>Workforce Diversity</h3>
          <ul>
            <li><strong>Equal Opportunity:</strong> Fair employment practices regardless of background or identity</li>
            <li><strong>Inclusive Recruitment:</strong> Diverse candidate sourcing and inclusive hiring processes</li>
            <li><strong>Career Development:</strong> Equal opportunities for advancement and professional growth</li>
            <li><strong>Leadership Representation:</strong> Diverse representation at all organizational levels</li>
            <li><strong>Pay Equity:</strong> Fair and equitable compensation practices across all demographics</li>
          </ul>

          <h3>Customer and Community Engagement</h3>
          <ul>
            <li><strong>Accessible Design:</strong> Personal Transportation Vehicles designed for diverse user needs</li>
            <li><strong>Community Outreach:</strong> Engagement with diverse communities and organizations</li>
            <li><strong>Cultural Competency:</strong> Services and communication adapted for diverse customer bases</li>
            <li><strong>Barrier Removal:</strong> Addressing systemic barriers to PTV access and adoption</li>
          </ul>

          <h3>Supplier and Partner Diversity</h3>
          <ul>
            <li><strong>Diverse Suppliers:</strong> Prioritizing partnerships with diverse-owned businesses</li>
            <li><strong>Capacity Building:</strong> Supporting minority and women-owned suppliers</li>
            <li><strong>Local Partnerships:</strong> Engaging with local and community-based organizations</li>
            <li><strong>Inclusive Procurement:</strong> Fair and inclusive supplier selection processes</li>
          </ul>

          <h2>Protected Characteristics and Equal Treatment</h2>
          <p>
            TEKO Personal Transportation Vehicle prohibits discrimination and ensures equal treatment regardless of:
          </p>
          <ul>
            <li><strong>Race and Ethnicity:</strong> All racial and ethnic backgrounds welcomed and valued</li>
            <li><strong>Gender Identity:</strong> Support for all gender identities and expressions</li>
            <li><strong>Sexual Orientation:</strong> Inclusive environment for LGBTQ+ individuals</li>
            <li><strong>Age:</strong> Respect for employees and customers of all ages</li>
            <li><strong>Disability Status:</strong> Accommodation and accessibility for individuals with disabilities</li>
            <li><strong>Religious Beliefs:</strong> Respect for all religious and spiritual practices</li>
            <li><strong>Veteran Status:</strong> Special support and opportunities for military veterans</li>
            <li><strong>Socioeconomic Background:</strong> Equal opportunities regardless of economic background</li>
          </ul>

          <h2>Diversity Initiatives and Programs</h2>

          <h3>Employee Resource Groups</h3>
          <ul>
            <li><strong>Affinity Networks:</strong> Employee-led groups based on shared identities or interests</li>
            <li><strong>Mentorship Programs:</strong> Cross-cultural mentoring and career development support</li>
            <li><strong>Cultural Celebrations:</strong> Recognition and celebration of diverse cultures and traditions</li>
            <li><strong>Professional Development:</strong> Targeted development programs for underrepresented groups</li>
          </ul>

          <h3>Education and Awareness</h3>
          <ul>
            <li><strong>Diversity Training:</strong> Comprehensive diversity and inclusion education for all employees</li>
            <li><strong>Unconscious Bias Training:</strong> Programs to address implicit bias in decision-making</li>
            <li><strong>Cultural Competency:</strong> Training on working effectively across cultural differences</li>
            <li><strong>Inclusive Leadership:</strong> Leadership development focused on inclusive management practices</li>
          </ul>

          <h3>Recruitment and Retention</h3>
          <ul>
            <li><strong>Diverse Recruiting:</strong> Partnerships with diverse universities and professional organizations</li>
            <li><strong>Inclusive Job Descriptions:</strong> Language and requirements that attract diverse candidates</li>
            <li><strong>Diverse Interview Panels:</strong> Inclusive interview processes with diverse representation</li>
            <li><strong>Retention Strategies:</strong> Programs to support retention of diverse talent</li>
          </ul>

          <h2>Accessibility and Accommodations</h2>

          <h3>Workplace Accessibility</h3>
          <ul>
            <li><strong>Physical Accessibility:</strong> Fully accessible TEKO facilities and workspaces</li>
            <li><strong>Technology Accommodations:</strong> Assistive technologies and adaptive equipment</li>
            <li><strong>Flexible Work Arrangements:</strong> Accommodations for diverse work needs and abilities</li>
            <li><strong>Communication Accessibility:</strong> Multiple communication formats and language support</li>
          </ul>

          <h3>Product Accessibility</h3>
          <ul>
            <li><strong>Universal Design:</strong> Personal Transportation Vehicles designed for diverse physical abilities</li>
            <li><strong>Adaptive Features:</strong> Customizable features for users with disabilities</li>
            <li><strong>Accessibility Testing:</strong> Rigorous testing with diverse user groups</li>
            <li><strong>Inclusive Documentation:</strong> User materials available in multiple formats and languages</li>
          </ul>

          <h2>Measurement and Accountability</h2>

          <h3>Diversity Metrics and Goals</h3>
          <ul>
            <li><strong>Representation Tracking:</strong> Regular measurement of workforce diversity at all levels</li>
            <li><strong>Pay Equity Analysis:</strong> Ongoing analysis to ensure equitable compensation</li>
            <li><strong>Inclusion Surveys:</strong> Employee feedback on inclusion and belonging experiences</li>
            <li><strong>Progress Reporting:</strong> Regular reporting on diversity initiatives and outcomes</li>
          </ul>

          <h3>Leadership Accountability</h3>
          <ul>
            <li><strong>Executive Commitment:</strong> Senior leadership accountable for diversity outcomes</li>
            <li><strong>Manager Training:</strong> All managers trained on inclusive leadership practices</li>
            <li><strong>Performance Integration:</strong> Diversity and inclusion metrics integrated into performance reviews</li>
            <li><strong>Recognition Programs:</strong> Recognition for managers who excel in creating inclusive environments</li>
          </ul>

          <h2>Community Partnership and Outreach</h2>

          <h3>Community Engagement</h3>
          <ul>
            <li><strong>Educational Partnerships:</strong> Collaborations with diverse educational institutions</li>
            <li><strong>Community Programs:</strong> Outreach programs in underserved communities</li>
            <li><strong>STEM Education:</strong> Support for STEM education in diverse schools and communities</li>
            <li><strong>Scholarship Programs:</strong> Educational scholarships for underrepresented students</li>
          </ul>

          <h3>Industry Leadership</h3>
          <ul>
            <li><strong>Industry Advocacy:</strong> Advocacy for diversity throughout the transportation industry</li>
            <li><strong>Best Practice Sharing:</strong> Sharing successful diversity initiatives with industry peers</li>
            <li><strong>Conference Participation:</strong> Active participation in diversity and inclusion conferences</li>
            <li><strong>Research Support:</strong> Supporting research on diversity in transportation and technology</li>
          </ul>

          <h2>Reporting and Complaint Procedures</h2>

          <h3>Safe Reporting Channels</h3>
          <ul>
            <li><strong>Multiple Channels:</strong> Various options for reporting discrimination or bias</li>
            <li><strong>Anonymous Reporting:</strong> Anonymous reporting options available</li>
            <li><strong>Confidential Investigations:</strong> Thorough and confidential investigation procedures</li>
            <li><strong>Retaliation Protection:</strong> Strong protections against retaliation for reporting</li>
          </ul>

          <h3>Response and Resolution</h3>
          <ul>
            <li><strong>Prompt Response:</strong> Quick response to all diversity-related concerns</li>
            <li><strong>Fair Investigation:</strong> Thorough and impartial investigation of all complaints</li>
            <li><strong>Appropriate Action:</strong> Corrective action taken when violations are confirmed</li>
            <li><strong>Follow-up Support:</strong> Ongoing support for affected individuals</li>
          </ul>

          <h2>Continuous Improvement and Innovation</h2>

          <h3>Policy Evolution</h3>
          <ul>
            <li><strong>Regular Review:</strong> Annual review and updating of diversity policies</li>
            <li><strong>Stakeholder Input:</strong> Employee and community input on policy improvements</li>
            <li><strong>Best Practice Integration:</strong> Incorporation of industry best practices</li>
            <li><strong>Innovation Focus:</strong> Continuous innovation in diversity and inclusion approaches</li>
          </ul>

          <h3>Future Commitments</h3>
          <ul>
            <li><strong>Ongoing Investment:</strong> Continued investment in diversity and inclusion programs</li>
            <li><strong>Technology Innovation:</strong> Using technology to advance diversity and inclusion</li>
            <li><strong>Global Perspective:</strong> Expanding diversity initiatives as TEKO grows globally</li>
            <li><strong>Long-term Vision:</strong> Long-term commitment to creating lasting change</li>
          </ul>

          <h2>Contact Diversity and Inclusion Team</h2>
          <p>
            For questions about diversity initiatives, reporting concerns, or learning about opportunities:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Diversity and Inclusion Office</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Friday, 9AM - 5PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our diversity and inclusion team is dedicated to creating an inclusive environment where 
              everyone can thrive and contribute to TEKO's mission of revolutionizing personal transportation.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
