import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother | null = null;

const Navbar = () => {
  useEffect(() => {
    const createSmoother = () => {
      if (smoother) return;
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 2.2,
        speed: 1.05,
        effects: true,
        autoResize: true,
        ignoreMobileResize: true,
        normalizeScroll: true,
      });

      smoother.scrollTop(0);
      smoother.paused(false);
    };

    const destroySmoother = () => {
      if (!smoother) return;
      smoother.kill();
      smoother = null;
    };

    let wasDesktop = window.innerWidth > 1024;
    if (wasDesktop) {
      createSmoother();
    }

    const links = document.querySelectorAll(".header ul a");
    const onHeaderLinkClick = (e: Event) => {
      if (window.innerWidth > 1024 && smoother) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        if (section) {
          smoother.scrollTo(section, true, "top top");
        }
      }
    };

    links.forEach((elem) => {
      elem.addEventListener("click", onHeaderLinkClick);
    });

    const onResize = () => {
      const isDesktop = window.innerWidth > 1024;
      if (isDesktop !== wasDesktop) {
        wasDesktop = isDesktop;
        if (isDesktop) {
          createSmoother();
        } else {
          destroySmoother();
        }
      }
      if (smoother) {
        ScrollSmoother.refresh(true);
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", onHeaderLinkClick);
      });
      window.removeEventListener("resize", onResize);
      destroySmoother();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <span className="navbar-logo-mark">HS</span>
        </a>
        <a
          href="mailto:hardik0556@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          hardik0556@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
