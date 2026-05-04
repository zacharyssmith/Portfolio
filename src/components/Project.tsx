import React from "react";
import eagle from '../assets/images/eagle.jpg';
import flowers from '../assets/images/flowers.jpg';
import neon from '../assets/images/neon.jpg';
import pinball from '../assets/images/pinball.jpg';
import spaceNeedle from '../assets/images/spaceNeedle.jpg';
import woodwork from '../assets/images/woodWork.jpg';
import '../assets/styles/Project.scss';

function Project() {
    return (
        <div className="projects-container" id="projects">
            <h1>Bio and Hobbies</h1>
            <p>I grow up and went to primary school in southwestern Ohio, a rural village in the heart of farm land. Graduating with less than 100 students in my class. I was activley involved in multiple sports from a young age, but found I excelled at football and was recogized as an All-State athlete two years in a row. This experience taught me the value of dedication, hard work, and teamwork.</p>

            <p>After high school, I attended Ohio University where I earned a Bachelor of Science degree in Computer Science. Being exposed for the first time to the world of software development, I was eager to learn about all the different aspects of programming and software engineering.</p>

            <p>In my free time, I enjoy exploring various hobbies and interests that enrich my life outside of work. Photography of wildlife, flowers, and natural landscapes is one of my favorite activities. Pinball has in a newly discovered passion that has brought a lot of joy in my free time, leading me to coding, engineering, and maintaing various projects. Wood working is another passion that has been with me the longest. From whittling small toys for my siblings to building intricate furniture pieces, woodworking has been a rewarding hobby that has taught me patience and precision.</p>


            <div className="projects-grid">
                <div className="project">
                    <img src={eagle} className="zoom" alt="thumbnail" width="100%" />
                </div>
                <div className="project">
                    <img src={flowers} className="zoom" alt="thumbnail" width="100%" />
                </div>
                <div className="project">
                    <img src={neon} className="zoom" alt="thumbnail" width="100%" />
                </div>
                <div className="project">
                    <img src={pinball} className="zoom" alt="thumbnail" width="100%" />
                </div>
                <div className="project">
                    <img src={spaceNeedle} className="zoom" alt="thumbnail" width="100%" />
                </div>
                <div className="project">
                    <img src={woodwork} className="zoom" alt="thumbnail" width="100%" />
                </div>
                {/* 
            <div className="project">
                <a href="https://yujisatojr.itch.io/highspeedchase" target="_blank" rel="noreferrer"><img src={mock09} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://yujisatojr.itch.io/highspeedchase" target="_blank" rel="noreferrer"><h2>High Speed Chase</h2></a>
                <p>Designed, developed, and launched a 3D multiplayer racing game with C# and Unity. This is available on Itch.io for gamers worldwide to enjoy.</p>
            </div>
            <div className="project">
                <a href="https://yujisatojr.itch.io/spacecraft" target="_blank" rel="noreferrer"><img src={mock08} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://yujisatojr.itch.io/spacecraft" target="_blank" rel="noreferrer"><h2>Astro Raiders</h2></a>
                <p>Developed and released a 2D shooting game with C# and Unity. This project is hosted on the Itch.io public marketplace.</p>
            </div>
            <div className="project">
                <a href="https://www.datumlearn.com/" target="_blank" rel="noreferrer"><img src={mock07} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://www.datumlearn.com/" target="_blank" rel="noreferrer"><h2>Datum: Integrated Learning Platform</h2></a>
                <p>This is an online educational platform that provides high-quality, data science-focused learning resources in the Japanese language. I created the entire platform from scratch using Ruby on Rails.</p>
            </div>
            <div className="project">
                <a href="http://www.wemanage.jp/" target="_blank" rel="noreferrer"><img src={mock06} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="http://www.wemanage.jp/" target="_blank" rel="noreferrer"><h2>WeManage: Real Estate Asset Management</h2></a>
                <p>This mobile application allows realtors in Japan to securely manage their property information and view future income predictions. This app is built with Ruby on Rails and JavaScript.</p>
            </div>
            <div className="project">
                <a href="https://www.byuh.edu/covid-19-case-management" target="_blank" rel="noreferrer"><img src={mock05} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://www.byuh.edu/covid-19-case-management" target="_blank" rel="noreferrer"><h2>COVID-19 Case Management</h2></a>
                <p>Built official charts for COVID/vaccination tracking for an educational institution using JavaScript and the Google Sheets API v4. The dashboard served the university's leadership in their decision-making processes.</p>
            </div>
            <div className="project">
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><img src={mock04} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><h2>Multiple Regression Property Analysis</h2></a>
                <p>Analyzed the real estate market in Japan and predicted property prices by implementing statistical methods such as OLS and multi-regression analysis. This project leveraged Python and various libraries such as Pandas, NumPy, Matplotlib, and Scikit-Learn.</p>
            </div>
            <div className="project">
                <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><img src={mock03} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><h2>Programs of Study</h2></a>
                <p>Designed and developed a custom component for a CMS-based platform (e.g., 'Brightspot') using Java, Handlebars, and LESS. University students can find their majors of interest through this module.</p>
            </div>
            <div className="project">
                <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><img src={mock02} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><h2>Transfer Evaluation Matrix</h2></a>
                <p>Created an interactive CSV table generator with Java, Handlebars, and LESS. This project helps transfer students to quickly identify eligible credits.</p>
            </div>
            <div className="project">
                <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><img src={mock01} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><h2>Submeowrine</h2></a>
                <p>Developed and released an Android mobile application using Java and Android Studio that runs a 2D shooting game.</p>
            </div> */}
            </div>
        </div>
    );
}

export default Project;