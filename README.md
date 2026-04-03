Confusion Mapping Website

Confusion Mapping Website is a web-based tool built with Next.js that helps users analyze and map out their thoughts, ideas, or confusions in a structured way. Users can log in, track history, categorize entries with tags, and export their results as PDFs. This project is designed as a frontend-focused website with safe local storage for user data, ensuring no backend disruption during testing or prototyping.


---

🚀 Features

User Authentication: Simple login system with secure handling (Supabase-powered).

Confusion Mapping: Users can type in confusions or ideas, and the system provides analysis.

History Tracking: Automatically stores past entries in a safe, local storage-based history.

Tag System: Categorize and organize entries with custom tags.

Export as PDF: Users can export their mapped content and history for offline use.

Clean Dashboard: Simple, user-friendly interface with an intuitive green theme.



---

🛠 Technologies Used

Next.js 16 – Frontend framework

React – UI components

Supabase – Authentication and optional backend (safe prototype integration)

Local Storage – For storing history and tags safely on the frontend

Tailwind CSS – Styling and responsive design

jsPDF – PDF export functionality



---

📦 Getting Started

1. Clone the repository:

git clone https://github.com/pobbathigowthamilatha/confusion-mapping-website.git
cd confusion-mapping-website


2. Install dependencies:

npm install


3. Setup environment variables:
Create a .env.local file with the following variables:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key


4. Run the development server:

npm run dev

Open http://localhost:3000 to view in your browser.




---

📁 Folder Structure

app/ – Main Next.js app files

.next/ – Auto-generated cache (do not edit manually)

public/ – Static assets

components/ – Reusable UI components

utils/ – Helper functions (PDF export, local storage management)



---

🌐 Deployment

This website can be deployed on Vercel for free:

1. Connect your GitHub repository to Vercel.


2. Use default settings for Next.js deployment.


3. Set the same environment variables in Vercel dashboard.


4. Click Deploy and your website will be live!




---

💡 Future Improvements

Add a search and filter option for history entries.

Implement themes and customization for the dashboard.

Enable collaboration or sharing of mapped confusions.



---

📜 License

This project is open-source and available under the MIT License.
