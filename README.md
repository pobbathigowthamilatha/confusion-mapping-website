
Confusion Mapping Website

Overview

Confusion Mapping Website is a Next.js web application designed to help users track, analyze, and resolve personal or work-related confusions efficiently.
Users can log in, create entries about their confusion, get AI-powered analysis, view their history, and export results as PDF for future reference.

Key features:

User authentication (Sign Up / Login with email or Google)

Input your confusion and get analysis powered by AI

Save history of confusions locally

Tag system for organizing confusions

Export results as PDF

Clean and responsive dashboard interface



---

Getting Started

Prerequisites

Make sure you have installed:

Node.js v18+

npm (comes with Node.js)


Installation

1. Clone the repository:



git clone https://github.com/pobbathigowthamilatha/confusion-mapping-website.git

2. Navigate to the project folder:



cd confusion-mapping-website

3. Install dependencies:



npm install

4. Create a .env.local file with the following environment variables:



NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
NEXT_PUBLIC_GEMINI_KEY=YOUR_GEMINI_API_KEY

5. Start the development server:



npm run dev

Open http://localhost:3000 in your browser.


---

Usage

1. Sign up or log in with Google.


2. Enter your confusion in the dashboard.


3. Get AI-powered analysis instantly.


4. Save or export the result as PDF.


5. View history and tags to track past confusions.




---

Deployment

This project can be deployed easily on Vercel:

1. Connect the GitHub repository to Vercel.


2. Add your .env variables in Vercel dashboard.


3. Click Deploy, and your website will go live.


Contributing

Feel free to fork this repository and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.


---

License

This project is open source and available under the MIT License.


