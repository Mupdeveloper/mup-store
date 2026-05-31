# Mup Phones 🚀

A full-stack 3D iPhone product website with Node.js/Express backend.

---

## Project Structure

```
mup-phones/
├── server.js              ← Express entry point
├── package.json
├── .env.example           ← Copy to .env
├── data/
│   └── products.json      ← Product catalog
├── routes/
│   ├── products.js        ← GET /api/products
│   ├── orders.js          ← POST /api/orders
│   └── contact.js         ← POST /api/contact
└── public/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── phone3d.js     ← 3D animation & mouse tracking
        └── app.js         ← API calls, forms, UI logic
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env

# 3. Run dev server (auto-reload)
npm run dev

# 4. Open http://localhost:3000
```

---

## API Endpoints

| Method | Path               | Description              |
|--------|--------------------|--------------------------|
| GET    | /api/health        | Server health check      |
| GET    | /api/products      | List all phone models    |
| GET    | /api/products/:id  | Single phone model       |
| POST   | /api/orders        | Place an order           |
| GET    | /api/orders/:id    | Look up an order by ID   |
| POST   | /api/contact       | Submit contact form      |

### POST /api/orders — Body

```json
{
  "productId": "mup-pro-max",
  "color": "Midnight",
  "storage": "256GB",
  "quantity": 1,
  "customer": {
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

---

## Deployment

### Option A — Railway (easiest, free tier)
1. Push this folder to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Add env var: `NODE_ENV=production`
4. Railway auto-detects `npm start` — done!

### Option B — Render
1. Push to GitHub
2. https://render.com → New Web Service → connect repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Add env var: `NODE_ENV=production`

### Option C — Fly.io
```bash
npm install -g flyctl
flyctl auth login
flyctl launch        # follow prompts
flyctl deploy
```

### Option D — VPS (Ubuntu/Debian)
```bash
# Install Node 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone/copy your project, then:
npm install
npm install -g pm2
pm2 start server.js --name mup-phones
pm2 save
pm2 startup   # auto-start on reboot

# Optional: Nginx reverse proxy on port 80
# sudo nano /etc/nginx/sites-available/mup-phones
# (see nginx config below)
```

#### Nginx config (port 80 → 3000)
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Adding a Real Database

The orders are stored in-memory by default (they reset on restart).
To persist them, swap the in-memory array in `routes/orders.js` for:

- **MongoDB**: `npm install mongoose` — connect in `server.js`, create an Order schema
- **PostgreSQL**: `npm install pg` — connect pool, run `INSERT INTO orders ...`
- **SQLite** (simplest): `npm install better-sqlite3` — zero config file DB

---

## Environment Variables

| Variable   | Default       | Description          |
|------------|---------------|----------------------|
| PORT       | 3000          | HTTP listen port     |
| NODE_ENV   | development   | Environment mode     |
