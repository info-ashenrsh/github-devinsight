 <div align="center">

# 💜 GitHub DevInsight

### Explore. Analyze. Be Inspired.

<img src="assets/devinsight-mascot.gif" width="360" alt="Cute animated GitHub DevInsight mascot">

**A modern GitHub analytics dashboard for exploring developer profiles, repositories, and coding activity.**

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Powered-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub-REST_API-181717?style=for-the-badge&logo=github)
![Netlify](https://img.shields.io/badge/Deployed_on-Netlify-00C7B7?style=for-the-badge&logo=netlify)

</div>

---

<div align="center">

### 🚀 <a href="https://github-devinsight.netlify.app/"><strong>View Live Demo – github-devinsight.netlify.app</strong></a>

</div>

## 🌟 About the Project

**GitHub DevInsight** is a modern, interactive dashboard designed to make exploring GitHub profiles and repositories easier.

Simply enter a GitHub username to explore profile information, repository details, developer statistics, and recent public activity through a clean and responsive interface.

Built with React and Vite, powered by the GitHub REST API, and integrated with Netlify Functions.

## ✨ Key Features

- 🔍 **GitHub Profile Search** – Search and explore GitHub users.
- 📊 **Developer Analytics** – View useful GitHub statistics.
- 📁 **Repository Explorer** – Discover public repositories and details.
- ⚡ **Recent Activity** – Explore public GitHub activity.
- 🎨 **Modern UI** – Clean, attractive dashboard design.
- 📱 **Responsive Design** – Works across different screen sizes.
- 🔐 **Secure API Integration** – Serverless function protects the GitHub token.
- ☁️ **Netlify Deployment** – Cloud hosting and serverless functions.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive UI |
| GitHub REST API | GitHub data integration |
| Netlify Functions | Serverless backend |
| Netlify | Hosting and deployment |

## 📂 Project Structure

```text
github-devinsight/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProfileCard.jsx
│   │   ├── RepositoryCard.jsx
│   │   └── StatsCard.jsx
│   │
│   ├── pages/
│   │   └── Dashboard.jsx
│   │
│   ├── services/
│   │   └── githubApi.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── netlify/
│   └── functions/
│       └── github.js
│
├── assets/
│   └── devinsight-mascot.gif
│
├── index.html
├── netlify.toml
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/info-ashenrsh/github-devinsight.git
```

### 2. Navigate to the Project

```bash
cd github-devinsight
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
GITHUB_TOKEN=your_github_personal_access_token
```

**Security note:** Never upload your `.env` file or expose your GitHub token publicly.

### 5. Start the Development Server

```bash
npx netlify dev
```

Open the local URL displayed in your terminal.

### 6. Build for Production

```bash
npm run build
```

## 🔐 Environment Configuration

| Variable | Description |
|---|---|
| `GITHUB_TOKEN` | GitHub personal access token used by the serverless function |

For Netlify deployment, configure `GITHUB_TOKEN` in your site's environment variables.

## ☁️ Deployment

GitHub DevInsight is configured for Netlify deployment.

1. Connect your GitHub repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist`.
4. Configure the functions directory as `netlify/functions`.
5. Add the `GITHUB_TOKEN` environment variable.
6. Deploy your application.

## 🗺️ Future Improvements

- [ ] Advanced repository analytics
- [ ] Contribution activity visualizations
- [ ] Repository filtering and sorting
- [ ] More detailed developer insights
- [ ] Additional dashboard customization

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome!

1. Fork this repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 👨‍💻 Developer

**GitHub DevInsight** — built with curiosity, creativity, and a passion for developer tools.

[GitHub Profile](https://github.com/info-ashenrsh)

---

<div align="center">

### 💜 Thanks for Visiting!

**Explore. Analyze. Be Inspired.**

If you like this project, don't forget to give it a ⭐

</div>
