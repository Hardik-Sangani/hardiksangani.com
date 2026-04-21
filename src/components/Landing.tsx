import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              HARDIK
              <br />
              <span>SANGANI</span>
            </h1>
            <p style={{fontStyle: 'italic', opacity: 0.8, marginTop: '20px', fontSize: '1.4rem', letterSpacing: '2px', fontFamily: 'serif', textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
              "Innovating the future with data and code."
            </p>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Data Scientist</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">Data Scientist</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
