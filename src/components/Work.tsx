import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "Student Performance Analyzer",
    category: "EDA + Dashboard",
    stack:
      "Python, Pandas, Seaborn, Streamlit, CSV profiling, trend insights",
    image: "/images/demo-student-performance.svg",
    alt: "Student performance dashboard preview",
  },
  {
    title: "Movie Review Sentiment",
    category: "NLP Basics",
    stack:
      "Python, Scikit-learn, TF-IDF, Logistic Regression, model comparison",
    image: "/images/demo-sentiment-nlp.svg",
    alt: "Sentiment classification app preview",
  },
  {
    title: "Sales Forecast Lite",
    category: "Time Series",
    stack:
      "Python, Prophet, Matplotlib, feature engineering, weekly forecast",
    image: "/images/demo-sales-forecast.svg",
    alt: "Sales forecasting chart preview",
  },
  {
    title: "Customer Churn Predictor",
    category: "Classification",
    stack:
      "Python, XGBoost, Scikit-learn, SHAP basics, FastAPI scoring endpoint",
    image: "/images/demo-churn-predictor.svg",
    alt: "Churn prediction analytics preview",
  },
  {
    title: "Campus Placement Insights",
    category: "BI + SQL",
    stack:
      "SQL, Power BI, Excel, KPI design, interactive filtering, cohort trends",
    image: "/images/demo-placement-bi.svg",
    alt: "Placement insights BI dashboard preview",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.stack}</p>
              </div>
              <WorkImage image={project.image} alt={project.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
