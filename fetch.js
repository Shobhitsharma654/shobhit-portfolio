const fs = require("fs");
const https = require("https");
require("dotenv").config();

const GITHUB_TOKEN =
  process.env.REACT_APP_GITHUB_TOKEN || process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const USE_GITHUB_DATA = process.env.USE_GITHUB_DATA;
const MEDIUM_USERNAME = process.env.MEDIUM_USERNAME;

const ERR = {
  requestFailed:
    "The request to GitHub didn't succeed. Check your token and username.",
  requestMediumFailed: "The request to Medium didn't succeed."
};

if (USE_GITHUB_DATA === "true") {
  if (!GITHUB_TOKEN || !GITHUB_USERNAME) {
    console.log(
      "GitHub fetch disabled: using static public/profile.json instead of GitHub token."
    );
    if (GITHUB_USERNAME !== undefined) {
      console.log(
        `GitHub profile display is enabled but token-based fetch will not run for ${GITHUB_USERNAME}.`
      );
    }
  } else {
    console.log(`Fetching profile data for ${GITHUB_USERNAME}`);
    const data = JSON.stringify({
      query: `
{
  user(login:"${GITHUB_USERNAME}") { 
    name
    bio
    avatarUrl
    location
    pinnedItems(first: 6, types: [REPOSITORY]) {
      totalCount
      edges {
          node {
            ... on Repository {
              name
              description
              forkCount
              stargazers {
                totalCount
              }
              url
              id
              diskUsage
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    }
}
`
    });

    const default_options = {
      hostname: "api.github.com",
      path: "/graphql",
      port: 443,
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "User-Agent": "Node"
      }
    };

    const req = https.request(default_options, res => {
      let responseData = "";

      console.log(`statusCode: ${res.statusCode}`);
      if (res.statusCode !== 200) {
        res.on("data", d => {
          responseData += d;
        });
        res.on("end", () => {
          console.error("GitHub response:", responseData);
          throw new Error(ERR.requestFailed);
        });
        return;
      }

      res.on("data", d => {
        responseData += d;
      });
      res.on("end", () => {
        fs.writeFile("./public/profile.json", responseData, function (err) {
          if (err) return console.log(err);
          console.log("saved file to public/profile.json");
        });
      });
    });

    req.on("error", error => {
      throw error;
    });

    req.write(data);
    req.end();
  }
}

if (MEDIUM_USERNAME !== undefined && MEDIUM_USERNAME !== "") {
  console.log(`Fetching Medium blogs data for ${MEDIUM_USERNAME}`);
  const options = {
    hostname: "api.rss2json.com",
    path: `/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`,
    port: 443,
    method: "GET"
  };

  const req = https.request(options, res => {
    let mediumData = "";

    console.log(`statusCode: ${res.statusCode}`);
    if (res.statusCode !== 200) {
      throw new Error(ERR.requestMediumFailed);
    }

    res.on("data", d => {
      mediumData += d;
    });
    res.on("end", () => {
      fs.writeFile("./public/blogs.json", mediumData, function (err) {
        if (err) return console.log(err);
        console.log("saved file to public/blogs.json");
      });
    });
  });

  req.on("error", error => {
    throw error;
  });

  req.end();
}
