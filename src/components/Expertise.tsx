import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';
import { faCog, faDatabase, faDesktop } from "@fortawesome/free-solid-svg-icons";

//Backend Technical Skills
const primaryBackend = [
    "Java",
    "Spring Boot",
    "Spring Data",
    "Spring JPA",
    "JUnit",
    "Mockito",
    "Gradle",
    "Maven",
    "Hibernate",
    "JWT",
    "OAuth2"];

const secondaryBackend = [
    "Spring Batch", "Spring Cloud", "Spring Integration", "Spring Security",
    "C#",
    "PHP",
    "Python",
    "JDBC",
    "Nexus",
    "Laravel",
    "Bash",
    "Apache Solr",
    "IBM MQ", "IBM MQExplorer", "IBM Integration Toolkit", "IBM WTX"];

//Frontend Technical Skills
const primaryFrontend = [
    "Angular",
    "Jasmine",
    "RxJS",
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "SASS"];

const secondaryFrontend = [
    "JSP",
    "JQuery",
    "Wordpress",
    "HCL DX",
    "Contentful"
];

//Other Technical Skills
const primaryDatabaseAndTools = [
    "Microsoft SQL Server",
    "MySQL",
    "Docker",
    "AWS EC2", "AWS S3", "AWS Lambda", "AWS SQS", "AWS SNS",
    "CI/CD",
    "MQTT",
    "Messaging Architectures",
    "Event-Driven Architecture",
    "Jenkins",
    "Git", "SVN",
    "GitHub Actions",
    "Jira",
    "Postman",
    "SoapUI",
    "Swagger",
];

//Tools & Integrations
const secondaryDatabaseAndTools = [
    "DB2",
    "Oracle",
    "LDAP",
    "ActiveDirectory",
    "Azure DevOps",
    "Apache Solr",
    "OpenSearch"
];


function Expertise() {
    return (
        <div className="container" id="expertise">
            <div className="skills-container">
                <h1>Full Stack Engineer</h1>
                <div className="skills-grid">
                    <div className="skill">
                        <FontAwesomeIcon icon={faCog} size="3x" />
                        <h3>Primary Back-End Skills:</h3>
                        <div className="flex-chips">
                            {primaryBackend.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="skill">
                        <FontAwesomeIcon icon={faDesktop} size="3x" />
                        <h3>Primary Front-End Skills:</h3>
                        <div className="flex-chips">
                            {primaryFrontend.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="skill">
                        <FontAwesomeIcon icon={faDatabase} size="3x" />
                        <h3 className="secondary">Other Primary Technical Skills:</h3>
                        <div className="flex-chips">
                            {primaryDatabaseAndTools.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="skill">
                        <h3 className="secondary">Secondary Back-End Skills:</h3>
                        <div className="flex-chips">
                            {secondaryBackend.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="skill">
                        <h3 className="secondary">Secondary Front-End Skills:</h3>
                        <div className="flex-chips">
                            {secondaryFrontend.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="skill">
                        <h3>Other Secondary Technical Skills:</h3>
                        <div className="flex-chips">
                            {secondaryDatabaseAndTools.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Expertise;