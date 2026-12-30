import React, {useState, useEffect} from "react";
import {motion, AnimatePresence} from "framer-motion";
import {FiMenu, FiX} from "react-icons/fi";
import "./Header.scss";
import {
  workExperiences,
  skillsSection,
  educationInfo,
  openSource,
  bigProjects,
  achievementSection
} from "../../portfolio";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("greeting");

  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewEducation = educationInfo.display;
  const viewSkills = skillsSection.display;
  const viewProjects = bigProjects.display;
  const viewAchievement = achievementSection.display;

  const navItems = [
    {href: "#greeting", id: "greeting", label: "<home/>", show: true},
    {href: "#education", id: "education", label: "education", show: viewEducation},
    {href: "#experience", id: "experience", label: "experience", show: viewExperience},
    {href: "#projects", id: "projects", label: "projects", show: viewProjects},
    {href: "#skills", id: "skills", label: "skills", show: viewSkills},
    {href: "#achievements", id: "achievements", label: "achievements", show: viewAchievement},
    {href: "#github", id: "github", label: "github", show: viewOpenSource},
    {href: "#contact", id: "contact", label: "connect", show: true}
  ].filter(item => item.show);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const sections = navItems
        .map(item => document.getElementById(item.id))
        .filter(Boolean);
      const scrollPos = scrollTop + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, {passive: true});
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems.length]);

  const handleLinkClick = id => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="dark-menu header fixed-header">
      <div
        className="scroll-progress-bar"
        style={{width: `${scrollProgress}%`}}
      />

      <div className="header-inner">
        <a
          href="#greeting"
          className="logo"
          onClick={() => handleLinkClick("greeting")}
        >
          <span className="logo-tag">&lt; </span>
          <span className="logo-name">Shobhit-Devfolio</span>
          <span className="logo-tag"> /&gt;</span>
        </a>

        <button
          type="button"
          className="menu-toggle-btn"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        {/* Desktop Nav */}
        <ul className="desktop-menu">
          {navItems.map(item => (
            <li key={item.id}>
              <a
                href={item.href}
                className={activeSection === item.id ? "active-nav" : ""}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu-drawer"
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: "auto"}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.25, ease: "easeInOut"}}
          >
            <ul className="mobile-menu-list">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{opacity: 0, x: -12}}
                  animate={{opacity: 1, x: 0}}
                  transition={{delay: idx * 0.035}}
                >
                  <a
                    href={item.href}
                    className={activeSection === item.id ? "active-nav" : ""}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
export default Header;
