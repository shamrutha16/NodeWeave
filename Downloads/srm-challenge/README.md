# SRM BFHL Full Stack Challenge

A production-ready REST API for hierarchy processing with a beautiful frontend interface.

## Project Structure

```
├── server.js              # Express backend with BFHL logic
├── package.json           # Dependencies
├── public/
│   └── index.html         # Frontend UI
├── vercel.json            # Vercel deployment config
└── README.md
```

## Quick Start

### Local Development

```bash
npm install
npm start
```

Server runs on `http://localhost:5000`

### API Endpoint

```
POST /bfhl
Content-Type: application/json

{
  "data": ["A->B", "A->C", "B->D"]
}
```

## Deployment to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/srm-bfhl.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Framework: Node.js
   - Root Directory: ./
   - Deploy

3. **Update server.js**
   - Replace `USER_ID`, `EMAIL_ID`, `COLLEGE_ROLL` with your actual credentials

## Deployment to Render

1. Push to GitHub (same steps as above)
2. Go to https://render.com
3. Click "New +"  → "Web Service"
4. Connect GitHub repository
5. Build Command: `npm install`
6. Start Command: `node server.js`
7. Deploy

## Testing

Visit `/` to see API status.

### Example Request

```bash
curl -X POST https://your-api.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data":["A->B","B->C","X->Y","Y->Z","Z->X"]}'
```

## Features

✅ Tree hierarchy processing  
✅ Cycle detection  
✅ Multi-parent handling  
✅ Input validation  
✅ CORS enabled  
✅ <3s response time  
✅ Beautiful UI with claymorphism  
✅ Production-ready code  

## Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Hosting**: Vercel or Render
- **Repository**: GitHub (public)

## Notes

- All logic uses DFS for tree building and cycle detection
- Adjacency list for efficient graph representation
- Set-based duplicate tracking
- Response time optimized for large inputs
