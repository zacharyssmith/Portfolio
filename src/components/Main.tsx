import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import myPicture from '../assets/images/zach2.jpg';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={myPicture} alt="Zach Smith" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/zacharyssmith" target="_blank" rel="noreferrer"><GitHubIcon /></a>
            <a href="https://www.linkedin.com/in/zach-smith/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
          </div>
          <h1>Zachary Smith</h1>
          <p>Technical leader with 14 years of consulting experience. Full stack experience in design,
            planning, and implementation. Specializing in integration and APIs of enterprise systems.</p>
          <span>Senior Software Engineer | Seattle, Washington | Ohio University - BS CS | <a href="mailto:zach@zacharyssmith.com">zach@zacharyssmith.com</a> | On-site, Hybrid, or Remote</span>

          <div className="mobile_social_icons">
            <a href="https://github.com/zacharyssmith" target="_blank" rel="noreferrer"><GitHubIcon /></a>
            <a href="https://www.linkedin.com/in/zach-smith/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;