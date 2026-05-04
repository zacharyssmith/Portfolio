import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="Jun 2012 - present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Lead Software Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle"><a href="https:g2o.com" target="_blank" rel="noreferrer">G2O</a> - Columbus, OH</h4>

            <ul>
              <li>
                9 clients / 20+ projects in the banking, finance, retail, government, and warehouse fulfilment industries.
              </li>
              <li>
                Leading teams of 2-15 developers, providing technical design and development guidance, code reviews, and mentoring.
              </li>
              <li>
                Estimating level of effort for proposals, providing solution options, PoC design and development, and working directly with client stakeholders, training, and demos.</li>
              <li>
                Recognized and awarded multiple times for being an excellent developer, lead, and exceeding client expectations and delivering exceptional results.
              </li>
              <li>
                Reporting Manager to other consultants; providing administrative management, guidance, mentoring, and placement recommendations.
              </li>
              <li>Interviewing potential candidates, providing feedback, and making hiring recommendations.</li>
            </ul>

          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jan 2024 - Current"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Senior Full Stack Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - Warehouse Management Client - Remote</h4>
            <ul>
              <li>
                Custom role management functionality in an existing application suite, automating customer personalization requests. Eliminated the need for development tickets and long waits for customer's requests.
              </li>
              <li>
                Intoduced new functionality in a critical domain of an existing application suite that integrated with multiple applications and teams.
              </li>
              <li>
                Overcame limitations of existing frameworks and designs, introduced new functionality by enhancing frameworks and developing custom solutions.
              </li>
              <li>
                New application developed with highly requested features to sell to their clients, first project developed using newly migrated infrastructure, and delivered in a short timeline and received excellent feedback from the client's business team.
              </li>
              <li>
                Full stack responsibilities, including backend development, API development, frontend development, and database design and development. In a cloud environment, integrating with multiple third-party systems to handle auth, notifications, and mobile capabilities.
              </li>
            </ul>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Nov 2023 - Mar 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Lead Software Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - State Agency Clients - Remote</h4>
            <ul>
              <li>
                Support team lead for 3 state agencies’ public facing web applications, providing prompt turnaround of fixes, enhancements, and direct contact for client inquiries.
              </li>
              <li>
                Mentored, trained, and provided guidance to a team of 2-5 developers, providing code reviews, technical design guidance, and development support.
              </li>
              <li>
                Provided client guidance on future state of architecture with cost/effort level estimations and solution options. Advising their employees on standing up and migrating site ownership.
              </li>
              <li>
                Provided training, onboarding, demos, bug fixes, content updates, and technical support.
              </li>
              <li>
                Tech Stacks included: React, AWS S3, Lambda, Secrets Manager, SES, KMS, API Gateway, Form.io, OAuth, Elasticsearch, LAMP Stack, PHP, Jenkins, IBM CMS, HTML, SCSS, JavaScript, JQuery.
              </li>
            </ul>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jun 2023 - Nov 2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Lead Software Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - State of Ohio Education - Remote</h4>
            <ul>
              <li>
                Designed, planned, implemented a LAMP stack for a public facing web application that provided students and teachers with shared digital resources.
              </li>
              <li>
                React application, Laravel PHP REST services, MySQL, and AWS EC2. Jenkins setup and configured as CI/CD for the project.
              </li>
              <li>
                Led a team of 4 developers, providing mentoring and guidance in being exposed to a new technical stack.
              </li>
              <li>
                Worked closely with client technical team to get new application and infrastructure designed, documented, and implemented.
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Feb 2020 - Aug 2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Lead Software Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - State of Ohio IOP - Remote</h4>
            <ul>
              <li>
                Led 13 projects, each with a different state agency and set of stakeholders, in migrating or creating public facing websites in the state's web content management system that was accessed by citizens of the state.
              </li>
              <li>
                Projects ranged from lift and shift to fully custom builds. Including, but not limited to; React, Elasticsearch, ESRI Maps, Monster.com, Form.io, AWS, site analytics (Google Analytics, Piwik), and social media integrations (Facebook, Twitter/X, LinkedIn).
              </li>
              <li>
                Worked closely with the client and the design teams to ensure designs and implementations worked with the CMS system and followed accessibility and WCAG standards. Using tools like BroswerStack, Lighthouse, and screen readers.
              </li>
              <li>
                Provided support and expertise to these agencies for enhancements, training, and issues, along with estimates and design solutions for each of the proposals to the state agencies.
              </li>
              <li>
                Tech Stack: IBM CMS, React, HTML, SCSS, JavaScript, JQuery, AWS (S3, Lambda, Secrets Manager, SES, KMS, API Gateway), Form.io, OAuth
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Nov 2019 - Feb 2020"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Senior Integration Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - Regional Bank - Remote</h4>
            <ul>
              <li>
                Part of the integration team developing ESB flows/routes for different banking applications and services. Involved in the entire life cycle from initial business requirements to production deployments and support.
              </li>
              <li>
                Providing service endpoints to support account opening, customer support, P2P payments, and money transfers.
              </li>
              <li>
                Utilizing SOAP and REST APIs, MQ, and mainframe transactions in integrating applications using Tibco BW and Jenkins CI/CD pipelines.
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Feb 2017 - Oct 2019"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Lead Integration Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - Health and Safety Sales Client - Remote</h4>
            <ul>
              <li>
                Designed, planned, and implemented two internal applications to support the client's sales team in creating and tracking bids sent out to vendors. Providing the users with history and suggested pricing in the application.
              </li>
              <li>
                Improved user's productivity by eliminating manual excel sheet calculations and look ups.
              </li>
              <li>
                Created full application environment: Java, Spring Data, Spring MVC, Vue.js, Microsoft SQL Server, Apache Solr, Active Directory, Amazon S3, Jenkins, GitHub, Apache Tomcat, JUnit, Maven, Ruby, Watir for automated testing.
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Dec 2015 - Jan 2017"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Senior Integration Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - National Shipping and Logistics Client - Remote</h4>
            <ul>
              <li>
                Involved in analyzing BRD and determined MVP for initial release. Gap analysis of client's current capabilities and desired functionality.
              </li>
              <li>
                Designed, estimated, and received approval from client for new integration flows and services. Sprint based planning and retrospectives (1 to 3-week iterations).
              </li>
              <li>
                Led team of developers; mentoring, code reviews, and lunch and learn training sessions.
              </li>
              <li>
                Involved in entire life cycle from initial business requirements to production deployments and support.
              </li>
              <li>
                Integration with multiple E-commerce and third party APIs.
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jun 2013 - Dec 2015"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Integration Engineer Consultant</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O - Regional Banking Client</h4>
            <ul>
              <li>
                Designed, planned, developed multiple SOA services in a new Enterprise Service Bus, using IBM IIB, Java and Spring REST services, and MQ.
              </li>
              <li>
                Our team provided the client's front-end teams and vendor's a full SOA implementation to support opening new accounts, transferring funds, applying for loans, and customer support management.
              </li>
              <li>
                Promoted over the 3.5 year engagement to a technical lead and took on integration architect responsibilities.
              </li>
              <li>
                Our work led to the client becoming a leader in it's region and selling the company to a national bank.
              </li>
              <li>
                Tech Stack: MQ, IIB, WTX, REST, Spring-data, SOAP, JSON, XML, WSDL, XSD,
                Maven, SVN, Nexus, Sonar, JMS, Ruby, Cucumber, SoapUi, Data Power
              </li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jun 2012 - Jun 2013"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">In-house developer</h3>
            <h4 className="vertical-timeline-element-subtitle">G2O</h4>
            <ul>
              <li>
                Completed 6 month boot camp, creating a functioning point-of-sale system using Java and Java Swing.
              </li>
              <li>
                Assisted project team in fixing bugs and writing automation test while gaining knowledge in enterprise Java applications.
              </li>
              <li>
                Tech Stack: Java, Spring, Ruby, Cucumber, Watir, Selenium, JUnit
              </li>
            </ul>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;