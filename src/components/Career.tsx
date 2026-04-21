import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Qualifications
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
                    <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE Data Science</h4>
                <h5>Jain University Bangalore</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              I am currently pursuing my undergraduate degree, focusing on data science, artificial intelligence, and software development. Actively building projects and staying up to date with the latest technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 12th</h4>
                <h5>MM School</h5>
              </div>
              <h3>Completed</h3>
            </div>
            <p>
              Successfully completed science studies, building a strong analytical foundation in mathematics and sciences.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 10th</h4>
                <h5>Kaanger Valley Academy</h5>
              </div>
              <h3>Completed</h3>
            </div>
            <p>
              Successfully completed secondary education, sparking my early interest in modern technology and computers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
