# BrightPath Consulting Website

A complete business website and lead dashboard built for the Sole Tribe Cursor workshop. Visitors can learn about BrightPath Consulting, submit a consultation enquiry, and the business owner can review those enquiries in a protected dashboard.

## Business overview

**BrightPath Consulting** helps small and medium-sized businesses improve operations, organize internal processes, and adopt practical digital tools.

- **Target customers:** Small business owners, startup founders, and growing companies
- **Location:** Bangkok, Thailand
- **Contact:** hello@brightpath.example | 02-000-0000

## Pages

| Page | URL | Purpose |
| --- | --- | --- |
| Home | `/` | Public website with services, process, and enquiry form |
| Lead Dashboard | `/dashboard` | Review and manage customer enquiries (login required) |
| Dashboard Login | `/dashboard/login` | Sign in before accessing the dashboard |

## Home page sections

The home page includes these sections in order:

1. Navigation
2. Hero
3. Customer Problem
4. Benefits
5. Services
6. How It Works
7. Customer Enquiry form
8. Footer

## Main features

- Responsive public website with professional blue styling
- Customer enquiry form with validation and clear success/error messages
- MongoDB storage for all submitted leads
- Protected lead dashboard with summary counts
- Search leads by name, email, or company
- Filter leads by status (new, contacted, qualified, closed)
- Update lead status from the dashboard
- Simple password-based dashboard login for workshop use

## Technology stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- MongoDB Atlas
- Mongoose
- Zod
- Lucide React

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

This project already includes a `.env.local` file for local development. You only need to add your MongoDB connection string.

Open `.env.local` and update these values:

```env
MONGODB_URI=PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE
DASHBOARD_PASSWORD=admin123
AUTH_SECRET=your-generated-secret
```

**Important:** The default dashboard password `admin123` is for local workshop use only. Change it before publishing a real application.

### 3. Add your MongoDB connection string

1. Open `.env.local`
2. Find `MONGODB_URI`
3. Replace `PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE` with your connection string from MongoDB Atlas
4. Save the file

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## MongoDB Atlas setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with a username and password
4. Configure **Network Access** and allow your IP address (or `0.0.0.0/0` for workshop testing only)
5. Click **Connect** on your cluster
6. Choose **Drivers**
7. Copy the connection string
8. Replace `<username>` and `<password>` with your database user credentials
9. Add a database name at the end of the connection string, for example:

```text
mongodb+srv://username:password@cluster.mongodb.net/brightpath
```

10. Paste the full value into `MONGODB_URI` in `.env.local`

## Required environment variables

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `DASHBOARD_PASSWORD` | Password used to log into `/dashboard/login` |
| `AUTH_SECRET` | Secret used to sign dashboard login sessions |

See `.env.example` for safe placeholder values you can share in Git.

## How to submit an enquiry

1. Open the home page at `/`
2. Scroll to **Book a Free Consultation**
3. Fill in the form
4. Click **Submit Enquiry**
5. You should see a success message when the enquiry is saved

## How to access the dashboard

1. Go to [http://localhost:3000/dashboard/login](http://localhost:3000/dashboard/login)
2. Enter the dashboard password from `.env.local` (default workshop password: `admin123`)
3. Click **Sign in**
4. Review leads, search, filter, and update statuses

## How to change the dashboard password

1. Open `.env.local`
2. Change the value of `DASHBOARD_PASSWORD`
3. Save the file
4. Restart the development server

## Editing business content

Most website text lives in one file:

```text
src/config/business.ts
```

Update business details, section headings, services, and form labels there instead of editing many components.

## Deploy to Vercel

1. Push your project to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the same environment variables in the Vercel project settings:
   - `MONGODB_URI`
   - `DASHBOARD_PASSWORD`
   - `AUTH_SECRET`
4. Deploy the project

After deployment, test both the enquiry form and the dashboard on your live URL.

## Production authentication warning

This workshop uses a simple password and signed cookie session for learning purposes. For a real production application, use a complete authentication solution such as:

- Auth.js
- Clerk
- Keycloak
- Your organization’s identity provider

## Useful commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Run production server
npm run lint     # Run ESLint
```

## Project structure

```text
src/
├── app/                 # Pages, API routes, and server actions
├── components/          # UI components for landing page and dashboard
├── config/business.ts   # Editable business content
├── lib/                 # Database, auth, and validation helpers
├── models/              # Mongoose models
└── types/               # Shared TypeScript types
```
