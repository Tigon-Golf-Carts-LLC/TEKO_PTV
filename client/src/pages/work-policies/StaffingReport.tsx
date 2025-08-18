import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, BarChart3 } from "lucide-react";

export default function StaffingReport() {
  return (
    <>
      <SEOHead
        title="Staffing Report - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Staffing Report providing transparency on workforce composition, hiring practices, and employment statistics for Personal Transportation Vehicle operations. Contact 1-844-847-9438 for staffing information."
        keywords="TEKO staffing report, PTV employment statistics, Personal Transportation Vehicle workforce, TEKO hiring"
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
              <BreadcrumbPage>Staffing Report</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <BarChart3 className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Staffing Report</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Reporting Period: January 2024 - December 2024
          </p>

          <div className="bg-blue-50 border-l-4 border-[hsl(var(--teko-purple))] p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-[hsl(var(--teko-purple))] mr-2" />
              <span className="font-semibold text-[hsl(var(--teko-navy))]">Employment and Staffing Inquiries</span>
            </div>
            <p className="text-gray-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] font-semibold hover:underline">
                1-844-847-9438
              </a>{" "}
              for employment opportunities and staffing information.
            </p>
          </div>

          <h2>Executive Summary</h2>
          <p>
            TEKO Personal Transportation Vehicle has experienced significant growth throughout 2024, reflecting our commitment 
            to expanding our workforce while maintaining our values of diversity, inclusion, and excellence. This staffing 
            report provides transparency into our employment practices, workforce composition, and strategic hiring initiatives 
            as we build the future of personal transportation.
          </p>

          <h2>Organizational Growth and Structure</h2>

          <h3>Overall Workforce Growth</h3>
          <ul>
            <li><strong>Total Employees:</strong> TEKO PTV has grown to support our expanding Personal Transportation Vehicle operations</li>
            <li><strong>Growth Rate:</strong> Strategic expansion aligned with business development and market demands</li>
            <li><strong>Geographic Distribution:</strong> Employees located across key markets and operational centers</li>
            <li><strong>Operational Structure:</strong> Organized to support research, development, manufacturing, and customer service</li>
          </ul>

          <h3>Departmental Composition</h3>
          <ul>
            <li><strong>Engineering and R&D:</strong> Core team developing innovative Personal Transportation Vehicle technology</li>
            <li><strong>Manufacturing and Operations:</strong> Production teams ensuring quality PTV manufacturing</li>
            <li><strong>Sales and Marketing:</strong> Customer-focused teams driving market adoption</li>
            <li><strong>Customer Support:</strong> Dedicated support specialists for TEKO PTV customers</li>
            <li><strong>Administration and Finance:</strong> Supporting infrastructure for business operations</li>
          </ul>

          <h2>Diversity and Inclusion Metrics</h2>

          <h3>Workforce Diversity Overview</h3>
          <p>
            TEKO Personal Transportation Vehicle is committed to building a diverse workforce that reflects the communities 
            we serve and brings varied perspectives to Personal Transportation Vehicle innovation:
          </p>
          <ul>
            <li><strong>Gender Representation:</strong> Ongoing efforts to achieve balanced gender representation across all levels</li>
            <li><strong>Ethnic and Racial Diversity:</strong> Diverse representation contributing to inclusive innovation</li>
            <li><strong>Age Diversity:</strong> Multi-generational workforce combining experience with fresh perspectives</li>
            <li><strong>Veterans Employment:</strong> Special initiatives supporting veteran employment and career development</li>
          </ul>

          <h3>Leadership Diversity</h3>
          <ul>
            <li><strong>Executive Team:</strong> Diverse leadership guiding TEKO's strategic direction</li>
            <li><strong>Management Levels:</strong> Increasing diversity representation at all management levels</li>
            <li><strong>Technical Leadership:</strong> Diverse technical leaders driving PTV innovation</li>
            <li><strong>Board Composition:</strong> Board diversity reflecting stakeholder and community interests</li>
          </ul>

          <h2>Recruitment and Hiring Practices</h2>

          <h3>Hiring Strategy</h3>
          <ul>
            <li><strong>Skills-Based Hiring:</strong> Focus on skills and competencies relevant to Personal Transportation Vehicle development</li>
            <li><strong>Inclusive Recruitment:</strong> Partnerships with diverse educational institutions and professional organizations</li>
            <li><strong>Internal Mobility:</strong> Priority given to internal candidates for advancement opportunities</li>
            <li><strong>Entry-Level Programs:</strong> Graduate and entry-level programs building future PTV talent</li>
          </ul>

          <h3>Recruitment Sources</h3>
          <ul>
            <li><strong>Universities and Colleges:</strong> Partnerships with engineering and technology programs</li>
            <li><strong>Professional Networks:</strong> Engagement with transportation and technology professional associations</li>
            <li><strong>Industry Transitions:</strong> Attracting talent from automotive, aerospace, and technology sectors</li>
            <li><strong>Referral Programs:</strong> Employee referral programs leveraging internal networks</li>
          </ul>

          <h2>Employee Development and Retention</h2>

          <h3>Professional Development Programs</h3>
          <ul>
            <li><strong>Technical Training:</strong> Ongoing training in Personal Transportation Vehicle technologies</li>
            <li><strong>Leadership Development:</strong> Management and leadership skill development programs</li>
            <li><strong>Cross-Functional Training:</strong> Opportunities to gain experience across different TEKO departments</li>
            <li><strong>External Education:</strong> Support for continuing education and professional certification</li>
          </ul>

          <h3>Career Advancement</h3>
          <ul>
            <li><strong>Internal Promotions:</strong> High rate of internal promotions and career advancement</li>
            <li><strong>Mentorship Programs:</strong> Formal and informal mentoring supporting career development</li>
            <li><strong>Succession Planning:</strong> Strategic planning for leadership succession and development</li>
            <li><strong>Skills Development:</strong> Individual development plans supporting career growth</li>
          </ul>

          <h2>Compensation and Benefits</h2>

          <h3>Competitive Compensation</h3>
          <ul>
            <li><strong>Market-Competitive Salaries:</strong> Compensation benchmarked against industry standards</li>
            <li><strong>Performance-Based Incentives:</strong> Merit-based compensation and bonus programs</li>
            <li><strong>Equity Participation:</strong> Opportunities for employees to share in TEKO's success</li>
            <li><strong>Pay Equity:</strong> Ongoing analysis to ensure equitable compensation practices</li>
          </ul>

          <h3>Comprehensive Benefits</h3>
          <ul>
            <li><strong>Health and Wellness:</strong> Comprehensive health insurance and wellness programs</li>
            <li><strong>Work-Life Balance:</strong> Flexible work arrangements and time-off policies</li>
            <li><strong>Retirement Planning:</strong> Retirement savings programs with company matching</li>
            <li><strong>Professional Development:</strong> Education and training benefit allowances</li>
          </ul>

          <h2>Workplace Culture and Environment</h2>

          <h3>Innovation Culture</h3>
          <ul>
            <li><strong>Creative Environment:</strong> Encouraging innovation and creative problem-solving</li>
            <li><strong>Collaboration:</strong> Cross-functional collaboration on Personal Transportation Vehicle projects</li>
            <li><strong>Continuous Learning:</strong> Culture of continuous learning and improvement</li>
            <li><strong>Risk-Taking:</strong> Supporting calculated risks and learning from failures</li>
          </ul>

          <h3>Employee Engagement</h3>
          <ul>
            <li><strong>Communication:</strong> Regular all-hands meetings and transparent communication</li>
            <li><strong>Feedback Systems:</strong> Regular employee surveys and feedback mechanisms</li>
            <li><strong>Recognition Programs:</strong> Employee recognition and appreciation programs</li>
            <li><strong>Social Activities:</strong> Team building and social engagement opportunities</li>
          </ul>

          <h2>Safety and Wellness</h2>

          <h3>Workplace Safety</h3>
          <ul>
            <li><strong>Safety Standards:</strong> Comprehensive workplace safety standards and protocols</li>
            <li><strong>Training Programs:</strong> Regular safety training for all employees</li>
            <li><strong>Incident Prevention:</strong> Proactive measures to prevent workplace incidents</li>
            <li><strong>Safety Culture:</strong> Culture where safety is everyone's responsibility</li>
          </ul>

          <h3>Employee Wellness</h3>
          <ul>
            <li><strong>Mental Health Support:</strong> Employee assistance programs and mental health resources</li>
            <li><strong>Physical Wellness:</strong> On-site fitness facilities and wellness programs</li>
            <li><strong>Stress Management:</strong> Programs and resources for managing work-related stress</li>
            <li><strong>Health Screening:</strong> Regular health screenings and preventive care programs</li>
          </ul>

          <h2>Remote and Flexible Work</h2>

          <h3>Flexible Work Arrangements</h3>
          <ul>
            <li><strong>Hybrid Work Model:</strong> Flexible combination of remote and in-office work</li>
            <li><strong>Remote Work Options:</strong> Full remote work available for eligible positions</li>
            <li><strong>Flexible Scheduling:</strong> Flexible hours to accommodate work-life balance</li>
            <li><strong>Technology Support:</strong> Full technology support for remote and hybrid workers</li>
          </ul>

          <h3>Collaboration Tools</h3>
          <ul>
            <li><strong>Digital Platforms:</strong> Advanced collaboration platforms for distributed teams</li>
            <li><strong>Virtual Meetings:</strong> Comprehensive virtual meeting and communication tools</li>
            <li><strong>Project Management:</strong> Digital project management and tracking systems</li>
            <li><strong>Knowledge Sharing:</strong> Digital platforms for knowledge sharing and collaboration</li>
          </ul>

          <h2>Future Staffing Initiatives</h2>

          <h3>Expansion Plans</h3>
          <ul>
            <li><strong>Strategic Growth:</strong> Planned workforce expansion aligned with business growth</li>
            <li><strong>New Locations:</strong> Potential expansion to additional geographic markets</li>
            <li><strong>Specialized Roles:</strong> Hiring for emerging roles in Personal Transportation Vehicle technology</li>
            <li><strong>Partnership Opportunities:</strong> Staffing considerations for strategic partnerships</li>
          </ul>

          <h3>Innovation in Hiring</h3>
          <ul>
            <li><strong>Skills Assessment:</strong> Advanced skills assessment tools for candidate evaluation</li>
            <li><strong>Diversity Technology:</strong> Technology tools to support diverse hiring practices</li>
            <li><strong>Virtual Onboarding:</strong> Enhanced virtual onboarding and integration processes</li>
            <li><strong>Predictive Analytics:</strong> Data analytics to improve hiring decisions and retention</li>
          </ul>

          <h2>Community and Industry Engagement</h2>

          <h3>Educational Partnerships</h3>
          <ul>
            <li><strong>University Collaborations:</strong> Partnerships with universities for talent pipeline development</li>
            <li><strong>Internship Programs:</strong> Comprehensive internship programs for students</li>
            <li><strong>STEM Education:</strong> Support for STEM education and career development</li>
            <li><strong>Research Partnerships:</strong> Collaborative research programs with academic institutions</li>
          </ul>

          <h3>Industry Leadership</h3>
          <ul>
            <li><strong>Professional Organizations:</strong> Active participation in transportation industry organizations</li>
            <li><strong>Conference Participation:</strong> Speaking and participation at industry conferences</li>
            <li><strong>Best Practices Sharing:</strong> Sharing employment best practices with industry peers</li>
            <li><strong>Standards Development:</strong> Contributing to industry employment and safety standards</li>
          </ul>

          <h2>Contact Human Resources</h2>
          <p>
            For employment opportunities, staffing information, or HR-related questions:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Human Resources Department</p>
            <p>Phone: <a href="tel:1-844-847-9438" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-847-9438</a></p>
            <p>Hours: Monday - Friday, 9AM - 5PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our HR team is available to discuss career opportunities, answer employment questions, 
              and provide information about joining the TEKO Personal Transportation Vehicle team.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
