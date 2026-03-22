# How to Host Your Portfolio on GitHub Pages

I have automatically configured your project to support **GitHub Pages** free hosting! 

Follow these steps to upload your code and make it live on the internet:

### 1. Create a GitHub Account & Repository
1. Go to [GitHub.com](https://github.com) and create an account if you don't have one.
2. Click the `+` icon in the top right to **Create a New Repository**.
3. Name it (e.g., `portfolio`), make it **Public**, and click "Create repository" (do NOT add a README or .gitignore yet).

### 2. Upload Your Code to GitHub
Open a new **Command Prompt** or **PowerShell**, navigate to your project folder (`c:\Users\91952\OneDrive\Desktop\Portfolio\portfolio`), and run these exact commands one by one:

```bash
git init
git add .
git commit -m "First commit: Portfolio ready for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```
*(Make sure to replace `YOUR_USERNAME/YOUR_REPOSITORY_NAME` with your actual GitHub link!)*

### 3. Activate GitHub Pages Hosting
1. Go to your new repository on GitHub.
2. Click **Settings** (the gear icon at the top).
3. On the left side menu, click **Pages**.
4. Under "Build and deployment", change the **Source** dropdown from "Deploy from a branch" to **"GitHub Actions"**.

### That's it!
Because I added a `.github/workflows/nextjs.yml` file for you, GitHub will immediately detect it and start building your website. Wait about 2-3 minutes, and your live URL will appear at the top of the **Pages** settings menu!
