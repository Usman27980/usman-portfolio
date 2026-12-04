# Usman Fareed — Premium Luxury Developer & Creative Designer Portfolio

A world-class, production-ready personal portfolio website for **Usman Fareed**, Web Developer & Creative Designer. Built with an award-winning dark luxury aesthetic, typography hierarchy, interactive 3D/abstract artwork, and a secure server-side **Google Sheets API** integration for contact form submissions.

---

## 🌟 Visual Identity & Design Direction

- **Luxury Developer Aesthetic**: Deep obsidian charcoal background (`#070709`), off-white typography, subtle metallic hairline borders, and glowing ambient violet/indigo accents.
- **Top-Tier Typography**: Clean pairings with Plus Jakarta Sans, Outfit, Cormorant Garamond, and JetBrains Mono for tabular data.
- **Anti-Slop Discipline**: No generic AI pill badges, no pseudo-code headers (`//`), no fake version indicators, balanced line lengths, and single-level elevation depth.
- **Interactions**: Custom desktop cursor with magnet effect, scroll progress tracker, interactive project case studies, and celebratory confetti upon verified transmission.

---

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Backend / Full-Stack**: Node.js, Express, `server.ts` with Vite dev middlewares
- **Serverless API**: Vercel Serverless Functions (`/api/contact.ts`, `/api/sheets-status.ts`)
- **Database / CRM**: Google Sheets v4 API via `googleapis` JWT Service Account
- **SEO & Performance**: Open Graph metadata, Twitter Cards, JSON-LD Schema.org Person markup, Sitemap.xml, Robots.txt

---

## 📊 Google Sheets Contact Form Integration

Whenever a visitor submits the contact form, their information is authenticated server-side and automatically appended to your designated Google Spreadsheet.

### Required Spreadsheet Columns (Row 1 of Sheet1)

Ensure Row 1 of your spreadsheet has these exact 8 headers:

| Col A | Col B | Col C | Col D | Col E | Col F | Col G | Col H |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Submission Date & Time** | **Full Name** | **Email Address** | **Phone Number** | **Subject** | **Message** | **Source** | **Submission Status** |

---

### Step-by-Step Google Cloud Service Account Setup

1. **Create a Google Cloud Project**:
   - Go to [Google Cloud Console](https://console.cloud.google.com).
   - Click the project dropdown and select **New Project**. Name it `Usman-Portfolio`.

2. **Enable Google Sheets API**:
   - In your project, go to **APIs & Services > Library**.
   - Search for **Google Sheets API** and click **Enable**.

3. **Create a Service Account**:
   - Go to **APIs & Services > Credentials**.
   - Click **Create Credentials > Service Account**.
   - Name it `portfolio-sheets-agent` and click **Done**.

4. **Generate Private Key JSON**:
   - Under the **Service Accounts** list, click on the newly created service account email.
   - Go to the **Keys** tab.
   - Click **Add Key > Create new key > JSON**.
   - A `.json` credentials file will download to your computer.

5. **Create & Share Google Spreadsheet**:
   - Open [Google Sheets](https://sheets.new) and create a new sheet.
   - Name it `Usman Fareed - Portfolio Inquiries`.
   - Paste the 8 column headers in Row 1.
   - Click the **Share** button in the top right.
   - Paste the `client_email` address from your downloaded JSON file into the invite box.
   - Set the role to **Editor** and click **Send / Share**.

6. **Extract Sheet ID**:
   - The Sheet ID is the long string in the browser URL:
     `https://docs.google.com/spreadsheets/d/`**`<GOOGLE_SHEET_ID>`**`/edit`

7. **Configure Environment Variables**:
   Add these 3 variables to your `.env` or Vercel dashboard:
   ```env
   GOOGLE_SERVICE_ACCOUNT_EMAIL="your-service-account@project.iam.gserviceaccount.com"
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   GOOGLE_SHEET_ID="your_google_sheet_id_here"
   ```

---

## 🌐 Deploying to Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: luxury developer portfolio for Usman Fareed"
   git branch -M main
   git remote add origin https://github.com/<your-username>/usman-fareed-portfolio.git
   git push -u origin main
   ```

2. **Import into Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in.
   - Click **Add New > Project** and import your GitHub repository.

3. **Add Environment Variables in Vercel**:
   - In the Vercel project configuration page (before clicking Deploy), expand **Environment Variables**:
     - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Paste your service account email.
     - `GOOGLE_PRIVATE_KEY`: Paste your private key string (ensure newlines are preserved or written as `\n`).
     - `GOOGLE_SHEET_ID`: Paste your Google Spreadsheet ID.

4. **Deploy**:
   - Click **Deploy**. Vercel will build the frontend into `dist/` and route `/api/*` to the serverless functions in `/api/`.

5. **Test**:
   - Visit your deployed URL, fill out the contact form, and watch the row immediately appear in your Google Sheet!

---

## 📄 CV Download Configuration

To enable the direct PDF download button in production:
1. Save your completed resume as `usman_fareed_cv.pdf`.
2. Place it in the `/public` directory: `/public/usman_fareed_cv.pdf`.
3. The in-app CV modal already renders a verified, pixel-perfect printable version and connects to print-to-PDF automatically.

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server (runs full-stack Express + Vite on port 3000)
npm run dev

# Build for production
npm run build
```
