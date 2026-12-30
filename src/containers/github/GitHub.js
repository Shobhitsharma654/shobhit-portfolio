import React, {useEffect, useState} from "react";
import {motion} from "framer-motion";
import {Fade} from "react-reveal";
import {
  FiGithub,
  FiExternalLink,
  FiStar,
  FiGitBranch,
  FiClock,
  FiActivity
} from "react-icons/fi";
import {socialMediaLinks} from "../../portfolio";
import "./GitHub.scss";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Shell: "#89e051",
  Go: "#00ADD8",
  Rust: "#dea584",
  Dart: "#00B4AB"
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

function getGithubUsername(url) {
  if (!url) return "shobhitsharma654";
  const parts = url.replace(/\/+$/, "").split("/");
  return parts[parts.length - 1] || "shobhitsharma654";
}

function formatTimeAgo(dateString) {
  if (!dateString) return "";
  const now = new Date();
  const updated = new Date(dateString);
  const diffDays = Math.floor((now - updated) / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return "today";
  if (diffDays < 30) return `${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths}mo ago`;
  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears}y ago`;
}

function buildWeeksFromContributions(contributions) {
  if (!Array.isArray(contributions) || contributions.length === 0) {
    return [];
  }
  const weeks = [];
  let currentWeek = [];
  const firstDay = new Date(contributions[0].date).getDay();
  for (let i = 0; i < firstDay; i++) {
    currentWeek.push(0);
  }
  contributions.forEach(item => {
    currentWeek.push(item.level || 0);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(0);
    }
    weeks.push(currentWeek);
  }
  return weeks;
}

export default function GitHub() {
  const githubUrl =
    socialMediaLinks.github || "https://github.com/shobhitsharma654";
  const username = getGithubUsername(githubUrl);

  const [profile, setProfile] = useState({
    name: "Shobhit Sharma",
    avatar_url: `https://github.com/${username}.png`,
    public_repos: 0,
    followers: 0,
    following: 0,
    html_url: githubUrl
  });
  const [repos, setRepos] = useState([]);
  const [contributionWeeks, setContributionWeeks] = useState([]);
  const [totalContributions, setTotalContributions] = useState(0);

  useEffect(() => {
    let isMounted = true;

    fetch(`https://api.github.com/users/${username}`)
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (isMounted && data) {
          setProfile({
            name: data.name || data.login || username,
            avatar_url: data.avatar_url || `https://github.com/${username}.png`,
            public_repos: data.public_repos ?? 0,
            followers: data.followers ?? 0,
            following: data.following ?? 0,
            html_url: data.html_url || githubUrl
          });
        }
      })
      .catch(() => {});

    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
    )
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (isMounted && Array.isArray(data)) {
          const ownRepos = data.filter(r => !r.fork);
          const sorted = (ownRepos.length >= 4 ? ownRepos : data)
            .sort(
              (a, b) =>
                b.stargazers_count - a.stargazers_count ||
                new Date(b.pushed_at) - new Date(a.pushed_at)
            )
            .slice(0, 4);
          setRepos(sorted);
        }
      })
      .catch(() => {});

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (isMounted && data) {
          setTotalContributions(data.total?.lastYear ?? 0);
          setContributionWeeks(
            buildWeeksFromContributions(data.contributions || [])
          );
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [username, githubUrl]);

  const accents = ["#10b981", "#38bdf8", "#38bdf8", "#a855f7"];

  return (
    <section className="github-section" id="github">
      <Fade bottom duration={1000} distance="20px">
        <div className="github-container">
          <h2 className="github-heading">
            <span className="heading-bracket">&lt; </span>
            GitHub
            <span className="heading-bracket"> /&gt;</span>
          </h2>

          <p className="github-subtitle">
            <span className="subtitle-comment">{"// "}</span>
            Pinned repositories &amp; contribution activity &ndash; live from
            GitHub
          </p>

          <div className="github-profile-banner">
            <div className="github-profile-left">
              <div className="github-avatar">
                <img src={profile.avatar_url} alt={profile.name} />
              </div>
              <div className="github-profile-info">
                <h3 className="github-profile-name">{profile.name}</h3>
                <p className="github-profile-stats">
                  <span className="stat-num">{profile.public_repos}</span> repos
                  &middot;{" "}
                  <span className="stat-num">{profile.followers}</span>{" "}
                  followers &middot;{" "}
                  <span className="stat-num">{profile.following}</span>{" "}
                  following
                </p>
              </div>
            </div>

            <motion.a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-view-profile-btn"
              whileHover={{y: -3, scale: 1.03}}
              whileTap={{y: 2, scale: 0.96}}
              transition={{type: "spring", stiffness: 400, damping: 20}}
            >
              <FiGithub />
              <span>VIEW PROFILE</span>
            </motion.a>
          </div>

          <div className="github-main-grid">
            <div className="github-repos-grid">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id || idx}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-repo-card"
                  style={{"--card-accent": accents[idx % accents.length]}}
                  whileHover={{y: -5}}
                  whileTap={{y: 2, scale: 0.98}}
                  transition={{type: "spring", stiffness: 320, damping: 22}}
                >
                  <div className="repo-card-header">
                    <span className="repo-name">
                      <span className="repo-bracket">&lt; </span>
                      {repo.name}
                      <span className="repo-bracket"> /&gt;</span>
                    </span>
                    <FiExternalLink className="repo-ext-icon" />
                  </div>

                  <p
                    className={`repo-desc ${
                      !repo.description ? "repo-desc-muted" : ""
                    }`}
                  >
                    {repo.description || "No description."}
                  </p>

                  <div className="repo-meta">
                    {repo.language && (
                      <span className="repo-lang">
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor:
                              LANGUAGE_COLORS[repo.language] || "#10b981"
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="repo-stat">
                      <FiStar /> {repo.stargazers_count}
                    </span>
                    <span className="repo-stat">
                      <FiGitBranch /> {repo.forks_count}
                    </span>
                  </div>

                  <div className="repo-updated">
                    <FiClock />
                    <span>{formatTimeAgo(repo.pushed_at)}</span>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="github-activity-card">
              <div className="activity-header">
                <div className="activity-title">
                  <FiActivity className="activity-icon" />
                  <span>Contribution Activity</span>
                </div>
                <span className="activity-badge">last 12 months</span>
              </div>

              <div className="activity-graph-wrapper">
                <div className="activity-graph-inner">
                  <div className="activity-months">
                    {MONTHS.map(month => (
                      <span key={month}>{month}</span>
                    ))}
                  </div>

                  <div className="activity-body">
                    <div className="activity-days">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div className="activity-grid">
                      {contributionWeeks.map((week, wIdx) => (
                        <div className="activity-week" key={wIdx}>
                          {week.map((level, dIdx) => (
                            <span
                              key={dIdx}
                              className={`activity-cell level-${level}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="activity-footer">
                <span className="activity-total">
                  {totalContributions} contributions in the last year
                </span>
                <div className="activity-legend">
                  <span>Less</span>
                  <span className="activity-cell level-0" />
                  <span className="activity-cell level-1" />
                  <span className="activity-cell level-2" />
                  <span className="activity-cell level-3" />
                  <span className="activity-cell level-4" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Fade>
    </section>
  );
}
