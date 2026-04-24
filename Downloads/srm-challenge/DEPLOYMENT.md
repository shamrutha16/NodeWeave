# DEPLOYMENT GUIDE

## Pre-Deployment Checklist

1. **Update credentials in server.js**
   ```javascript
   const USER_ID = "yourname_ddmmyyyy";        // e.g., "johndoe_25031999"
   const EMAIL_ID = "your@college.edu";        // Your college email
   const COLLEGE_ROLL = "your_roll_number";    // e.g., "21CS1001"
   ```

2. **Test locally**
   ```bash
   npm install
   npm start
   # Visit http://localhost:5000
   ```

## Vercel Deployment (Recommended)

### Step 1: Prepare GitHub Repository
```bash
git init
git add .
git commit -m "SRM BFHL Challenge Solution"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/srm-bfhl.git
git push -u origin main
```

### Step 2: Deploy on Vercel
- Go to https://vercel.com/new
- Select "Import Git Repository"
- Choose your GitHub repo
- Settings:
  - Framework: None (Express)
  - Root Directory: ./
  - Build Command: `npm install`
  - Start Command: `node server.js`
- Click Deploy

### Step 3: Get URLs
- API URL: `https://your-project.vercel.app/bfhl`
- Frontend: `https://your-project.vercel.app`

## Render Deployment

### Step 1: Same GitHub setup as above

### Step 2: Deploy on Render
- Go to https://render.com
- Click "New +"
- Select "Web Service"
- Connect GitHub repo
- Settings:
  - Name: srm-bfhl
  - Runtime: Node
  - Build Command: `npm install`
  - Start Command: `node server.js`
- Click Deploy

### Step 3: Get URLs
- API URL: `https://your-service.onrender.com/bfhl`
- Frontend: `https://your-service.onrender.com`

## Railway Deployment

- Go to https://railway.app
- New Project → Deploy from GitHub
- Select repo
- Add `PORT` as environment variable: `5000`
- Deploy

## Test API Endpoint

```bash
# Test with sample data
curl -X POST https://your-api-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data":["A->B","A->C","B->D"]}'
```

Expected response should include user_id, hierarchies, summary, etc.

## Common Issues

**CORS Error?**
→ CORS is already enabled in server.js

**API returns 500?**
→ Check server logs for errors

**Frontend can't reach API?**
→ Update API_URL in public/index.html to your deployed URL

**Deployment fails?**
→ Ensure package.json and server.js exist in root directory

## Final Submission

Fill the SRM submission form with:
1. API URL: `https://your-project.xxx/bfhl`
2. Frontend URL: `https://your-project.xxx`
3. GitHub URL: `https://github.com/YOUR_USERNAME/srm-bfhl`

---

**Speed Tip**: Test with 50-node datasets locally before submitting.
