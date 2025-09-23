import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import SEOHead from "@/components/SEOHead";
import { Phone, MessageSquare } from "lucide-react";

export default function FeedbackPolicy() {
  return (
    <>
      <SEOHead
        title="Feedback Policy - TEKO Personal Transportation Vehicle"
        description="TEKO PTV Feedback Policy for customer input, suggestions, and improvement recommendations for Personal Transportation Vehicles with continuous innovation. Call 1-844-844-6638."
        keywords="TEKO feedback policy, PTV customer feedback, Personal Transportation Vehicle feedback, TEKO suggestions"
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
              <BreadcrumbPage>Feedback Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article className="prose prose-lg max-w-none">
          <div className="flex items-center mb-6">
            <MessageSquare className="h-8 w-8 text-[hsl(var(--teko-purple))] mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 m-0">Feedback Policy</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-5 w-5 text-green-600 mr-2" />
              <span className="font-semibold text-green-800">Share Your Feedback</span>
            </div>
            <p className="text-green-700">
              Contact TEKO Personal Transportation Vehicle at{" "}
              <a href="tel:1-844-844-6638" className="text-green-600 font-semibold hover:underline">
                1-844-844-6638
              </a>{" "}
              to share your experiences, suggestions, and feedback.
            </p>
          </div>

          <h2>Our Commitment to Customer Feedback</h2>
          <p>
            TEKO Personal Transportation Vehicle values customer feedback as essential to our continuous improvement and innovation. 
            Your experiences, suggestions, and insights help us enhance our Personal Transportation Vehicle products, services, 
            and overall customer experience. This Feedback Policy outlines how we collect, process, and utilize customer feedback.
          </p>

          <h2>Types of Feedback We Welcome</h2>

          <h3>Product Feedback</h3>
          <ul>
            <li><strong>Performance Reviews:</strong> Real-world performance experiences with TEKO PTV products</li>
            <li><strong>Feature Suggestions:</strong> Ideas for new features or improvements to existing capabilities</li>
            <li><strong>Design Input:</strong> Aesthetic and ergonomic feedback on Personal Transportation Vehicle design</li>
            <li><strong>Quality Reports:</strong> Information about product quality, durability, and reliability</li>
            <li><strong>Safety Observations:</strong> Important safety-related feedback and suggestions</li>
          </ul>

          <h3>Service Feedback</h3>
          <ul>
            <li><strong>Customer Support:</strong> Experiences with TEKO customer service interactions</li>
            <li><strong>Delivery Services:</strong> Feedback on delivery timing, handling, and communication</li>
            <li><strong>Maintenance Services:</strong> Input on repair, maintenance, and service quality</li>
            <li><strong>Sales Experience:</strong> Feedback on the purchase process and sales interactions</li>
            <li><strong>Training Programs:</strong> Effectiveness of TEKO safety and operation training</li>
          </ul>

          <h3>Digital Experience Feedback</h3>
          <ul>
            <li><strong>Website Usability:</strong> Feedback on tekoptv.com navigation and functionality</li>
            <li><strong>Mobile App Experience:</strong> Input on TEKO mobile applications and features</li>
            <li><strong>Online Documentation:</strong> Suggestions for improving user manuals and guides</li>
            <li><strong>Digital Services:</strong> Feedback on online tools and digital services</li>
          </ul>

          <h2>Feedback Collection Methods</h2>

          <h3>Direct Communication Channels</h3>
          <ul>
            <li><strong>Phone Support:</strong> Call 1-844-844-6638 to speak directly with feedback specialists</li>
            <li><strong>Email Feedback:</strong> Dedicated email channels for structured feedback submission</li>
            <li><strong>Online Forms:</strong> Comprehensive feedback forms available on tekoptv.com</li>
            <li><strong>Live Chat:</strong> Real-time feedback through website chat support</li>
          </ul>

          <h3>Structured Feedback Programs</h3>
          <ul>
            <li><strong>Customer Surveys:</strong> Periodic surveys sent to TEKO PTV owners and users</li>
            <li><strong>Focus Groups:</strong> Organized sessions for in-depth product feedback</li>
            <li><strong>Beta Testing:</strong> Early access programs for new features and products</li>
            <li><strong>User Advisory Board:</strong> Regular feedback sessions with select customers</li>
          </ul>

          <h3>Social and Community Feedback</h3>
          <ul>
            <li><strong>Social Media:</strong> Feedback through official TEKO social media channels</li>
            <li><strong>Online Reviews:</strong> Monitoring and responding to public review platforms</li>
            <li><strong>Community Forums:</strong> Dedicated spaces for customer discussion and feedback</li>
            <li><strong>Events and Trade Shows:</strong> Face-to-face feedback opportunities at industry events</li>
          </ul>

          <h2>Feedback Processing and Response</h2>

          <h3>Initial Response</h3>
          <ul>
            <li><strong>Acknowledgment:</strong> All feedback acknowledged within 24 hours of receipt</li>
            <li><strong>Categorization:</strong> Feedback categorized by type, priority, and department</li>
            <li><strong>Tracking Number:</strong> Unique reference number assigned for follow-up</li>
            <li><strong>Timeline Communication:</strong> Expected response timeframe communicated to customer</li>
          </ul>

          <h3>Review and Analysis</h3>
          <ul>
            <li><strong>Technical Review:</strong> Engineering team evaluation for product-related feedback</li>
            <li><strong>Service Review:</strong> Customer service team analysis of service feedback</li>
            <li><strong>Impact Assessment:</strong> Evaluation of feedback impact on product development</li>
            <li><strong>Feasibility Study:</strong> Assessment of implementation possibilities for suggestions</li>
          </ul>

          <h2>Implementation and Follow-up</h2>

          <h3>Feedback Implementation</h3>
          <ul>
            <li><strong>Priority Assessment:</strong> High-impact feedback prioritized for implementation</li>
            <li><strong>Development Planning:</strong> Integration into product roadmap and development cycles</li>
            <li><strong>Testing and Validation:</strong> Rigorous testing of feedback-driven improvements</li>
            <li><strong>Customer Communication:</strong> Updates provided on implementation progress</li>
          </ul>

          <h3>Customer Follow-up</h3>
          <ul>
            <li><strong>Progress Updates:</strong> Regular updates on feedback status and implementation</li>
            <li><strong>Outcome Communication:</strong> Results and decisions communicated to feedback providers</li>
            <li><strong>Satisfaction Verification:</strong> Follow-up to ensure customer satisfaction with response</li>
            <li><strong>Continuous Engagement:</strong> Ongoing dialogue with active feedback contributors</li>
          </ul>

          <h2>Feedback Privacy and Confidentiality</h2>

          <h3>Privacy Protection</h3>
          <ul>
            <li><strong>Anonymous Options:</strong> Anonymous feedback options available for all channels</li>
            <li><strong>Data Protection:</strong> Customer information protected according to privacy policy</li>
            <li><strong>Confidentiality:</strong> Sensitive feedback treated with strict confidentiality</li>
            <li><strong>Consent Requirements:</strong> Clear consent obtained before sharing feedback publicly</li>
          </ul>

          <h3>Public Use of Feedback</h3>
          <ul>
            <li><strong>Permission Required:</strong> Explicit permission sought before public use of feedback</li>
            <li><strong>Attribution Options:</strong> Choice between anonymous and attributed public feedback</li>
            <li><strong>Testimonial Use:</strong> Clear agreements for testimonial and marketing use</li>
            <li><strong>Opt-out Options:</strong> Easy removal of publicly shared feedback upon request</li>
          </ul>

          <h2>Incentives and Recognition</h2>

          <h3>Feedback Incentive Programs</h3>
          <ul>
            <li><strong>Feedback Rewards:</strong> Incentives for detailed and constructive feedback</li>
            <li><strong>Implementation Recognition:</strong> Special recognition for implemented suggestions</li>
            <li><strong>Beta Program Benefits:</strong> Early access to new features for active contributors</li>
            <li><strong>Customer Appreciation:</strong> Regular appreciation programs for feedback contributors</li>
          </ul>

          <h3>Community Recognition</h3>
          <ul>
            <li><strong>Contributor Highlights:</strong> Recognition of valuable feedback contributors</li>
            <li><strong>Success Stories:</strong> Sharing of feedback-driven improvement success stories</li>
            <li><strong>Advisory Positions:</strong> Opportunities to join customer advisory groups</li>
            <li><strong>Special Events:</strong> Exclusive access to TEKO events and announcements</li>
          </ul>

          <h2>Feedback Quality Standards</h2>

          <h3>Constructive Feedback Guidelines</h3>
          <ul>
            <li><strong>Specific Examples:</strong> Detailed examples and specific situations preferred</li>
            <li><strong>Actionable Suggestions:</strong> Clear, actionable recommendations for improvement</li>
            <li><strong>Respectful Communication:</strong> Professional and respectful tone maintained</li>
            <li><strong>Factual Basis:</strong> Feedback based on actual experiences and observations</li>
          </ul>

          <h3>Feedback Standards</h3>
          <ul>
            <li><strong>Relevance:</strong> Feedback related to TEKO products, services, or experiences</li>
            <li><strong>Clarity:</strong> Clear and understandable communication</li>
            <li><strong>Completeness:</strong> Sufficient detail to understand and act upon feedback</li>
            <li><strong>Timeliness:</strong> Prompt reporting of time-sensitive issues or safety concerns</li>
          </ul>

          <h2>Feedback Integration in Business Operations</h2>

          <h3>Product Development Integration</h3>
          <ul>
            <li><strong>Design Influence:</strong> Customer feedback integrated into design processes</li>
            <li><strong>Feature Prioritization:</strong> Feedback used to prioritize new feature development</li>
            <li><strong>Quality Improvements:</strong> Feedback driving quality enhancement initiatives</li>
            <li><strong>Innovation Direction:</strong> Customer insights guiding innovation strategies</li>
          </ul>

          <h3>Service Enhancement</h3>
          <ul>
            <li><strong>Process Improvement:</strong> Service processes refined based on customer input</li>
            <li><strong>Training Development:</strong> Staff training programs updated using feedback insights</li>
            <li><strong>Policy Updates:</strong> Company policies adjusted to address customer concerns</li>
            <li><strong>Communication Enhancement:</strong> Customer communication improved through feedback</li>
          </ul>

          <h2>Contact Feedback Team</h2>
          <p>
            To share your feedback or learn more about our feedback programs:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-semibold text-[hsl(var(--teko-navy))] mb-2">TEKO Customer Feedback Team</p>
            <p>Phone: <a href="tel:1-844-844-6638" className="text-[hsl(var(--teko-purple))] hover:underline">1-844-844-6638</a></p>
            <p>Hours: Monday - Friday, 8AM - 7PM EST</p>
            <p>Website: tekoptv.com</p>
            <p className="text-sm text-gray-600 mt-3">
              Our feedback specialists are dedicated to listening to your experiences and ensuring your 
              input helps improve TEKO Personal Transportation Vehicle products and services.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
