================================================================================
WEB DEVELOPMENT LAB ASSIGNMENT | FIRST-YEAR B.TECH CSE (RGIPT)
PROJECT: EcoPulse — Smart Energy & Sustainable Computing Hub
================================================================================

1. PROJECT OVERVIEW & THEME
--------------------------------------------------------------------------------
Website Name   : EcoPulse
Theme Category : Sustainability Awareness, Clean Energy Tech & Green Computing (Theme F)
Institution    : Rajiv Gandhi Institute of Petroleum Technology (RGIPT)
Department     : Computer Science and Engineering & Energy Studies
Target Audience: First-year engineering and computer science students, faculty, and 
                 clean technology enthusiasts.
Main Purpose   : To educate students on renewable energy systems (solar PV, smart wind, 
                 battery storage) and green computing paradigms (low-power algorithms), 
                 while providing an interactive carbon/savings calculator, comparative 
                 benchmarking tables, and a student innovation project proposal portal.


2. PROJECT DIRECTORY STRUCTURE
--------------------------------------------------------------------------------
WebLab_Project/
│
├── index.html                  --> Main HTML5 semantic structure and content
├── style.css                   --> Modern responsive styling with Dark/Light themes
├── script.js                   --> Interactive features, live search, calculator, form validation
├── original_demo_backup.html   --> Backup of original provided HTML demonstration code
├── README.txt                  --> Comprehensive project documentation & viva answers
├── README.md                   --> Markdown formatted project documentation
│
└── assets/
    ├── images/
    │   ├── logo.svg                   --> Original vector brand logo for EcoPulse
    │   ├── solar-microgrid.svg        --> Vector illustration of rooftop PV microgrid
    │   ├── green-computing.svg        --> Vector illustration of low-carbon algorithms
    │   ├── wind-turbine.svg           --> Vector illustration of aerodynamic smart wind turbines
    │   └── campus-sustainability.svg  --> Architectural diagram of RGIPT green campus
    │
    ├── audio/
    │   └── campus_energy_intro.wav    --> Synthesized acoustic audio demonstration clip
    │
    └── video/
        └── clean_energy_overview.mp4  --> HTML5 educational video demonstration


3. VERIFICATION OF MINIMUM REQUIREMENTS (SECTION 7 COMPLIANCE)
--------------------------------------------------------------------------------
[x] At least 4 meaningful content sections and working navigation bar:
    - 7 distinct semantic sections: #home, #technologies, #benchmarks, #calculator, 
      #gallery, #faq, #register.
[x] At least 5 navigation links, including at least 3 in-page links:
    - 7 in-page navigation anchors + 1 external link (RGIPT Official Portal).
[x] At least 3 relevant images with descriptive alt text:
    - 5 original SVG graphics with meaningful alt attributes and captions.
[x] At least one list and one table or equivalent structured content:
    - Ordered list (<ol>), Unordered lists (<ul>), Description list (<dl>), 
      plus full comparative <table> with caption, thead, tbody, and tfoot.
[x] At least one form with correctly associated labels and input types:
    - Form includes text, email, number, date, radio, checkbox, select dropdown, 
      range slider, color picker, file upload, textarea, and action buttons.
[x] At least one JavaScript interaction demonstrated:
    - 1. Dark/Light Theme Switcher with localStorage persistence.
    - 2. Live Keyword Search filtering displayed tech cards in real time.
    - 3. Category Filter buttons (All, Solar, Wind, Green IT, Storage).
    - 4. Interactive Campus Carbon & Financial Savings Calculator.
    - 5. Live numerical display for range sliders.
    - 6. Dynamic Form Validation with interactive success toast notification.
    - 7. "Fill Sample Data" automated testing button.
    - 8. Mobile hamburger navigation menu toggle.
    - 9. Scroll Spy navigation active link tracker.
[x] Responsive layout that remains usable on a phone-sized screen:
    - Implemented with CSS Grid, Flexbox, and @media queries (max-width: 768px).
[x] Consistent design, readable contrast, meaningful page title, no broken links:
    - Accessible color contrast, WCAG 2.1 compliance, focus-visible states, skip link.
[x] All content and media original or credited:
    - All SVGs and audio files custom generated; sample video verified.


4. HOW TO RUN THE PROJECT LOCALLY
--------------------------------------------------------------------------------
Option A: Direct Browser Execution
1. Navigate to the `WebLab_Project` folder on your computer.
2. Double-click `index.html` (or right-click -> "Open with" -> Google Chrome / Edge / Firefox).

Option B: Using Visual Studio Code Live Server
1. Open the `WebLab_Project` folder inside VS Code.
2. Install the "Live Server" extension (by Ritwick Dey).
3. Right-click `index.html` and select "Open with Live Server".
4. The site will launch automatically at http://127.0.0.1:5500.

Option C: Using Python Built-in HTTP Server
1. Open terminal inside `WebLab_Project/`.
2. Run: python -m http.server 8000
3. Open http://localhost:8000 in your browser.


5. HOW TO PUBLISH ONLINE FOR FREE (SECTION 8 GUIDE)
--------------------------------------------------------------------------------
Method: GitHub Pages (Recommended)
1. Initialize a git repository inside `WebLab_Project`:
   git init
   git add .
   git commit -m "Initial commit of EcoPulse Lab Website"
2. Create a new public repository on GitHub (e.g. `ecopulse-rgipt`).
3. Push your code:
   git remote add origin https://github.com/<your-username>/ecopulse-rgipt.git
   git branch -M main
   git push -u origin main
4. On GitHub, navigate to: Settings -> Pages -> Source: Deploy from branch 'main' / (root).
5. Click Save. Your live URL will be active at:
   https://<your-username>.github.io/ecopulse-rgipt/


6. BACKEND AND DATABASE STATUS
--------------------------------------------------------------------------------
In accordance with lab safety instructions (Section 8.2 and Step 10):
- The registration and carbon calculator forms operate strictly as client-side 
  prototypes in this release.
- Submitted data is validated in browser JavaScript and logged to the developer console.
- No sensitive student passwords, authentication tokens, or personal identifiers are stored.
- For a production deployment, a managed service such as Firebase Firestore or Supabase 
  can be connected via backend environment variables.


================================================================================
7. VIVA & REFLECTION QUESTIONS (ANSWERS TO QUESTIONS 17 - 28)
================================================================================

Q17. What is the difference between HTML, CSS, and JavaScript?
Ans: 
- HTML (HyperText Markup Language) provides the semantic skeleton and content 
  structure of a web page (headings, paragraphs, tables, forms, media).
- CSS (Cascading Style Sheets) controls presentation, visual styling, colors, layout, 
  typography, and responsive adaptation across screen resolutions.
- JavaScript is a dynamic programming language that executes in the browser to add 
  interactive behavior, calculate data on the fly, validate user input, and modify 
  the DOM (Document Object Model) without requiring page reloads.

Q18. Why do we use <!DOCTYPE html> and the viewport meta tag?
Ans: 
- `<!DOCTYPE html>` informs the web browser that the document is written in modern 
  HTML5 standards, preventing the browser from rendering in quirky legacy modes.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` tells mobile 
  browsers to set the viewport width equal to the physical screen width of the device 
  and sets the initial zoom scale to 1:1. Without this tag, smartphones render mobile 
  webpages as shrunken desktop pages.

Q19. What is the difference between a class and an id in HTML/CSS?
Ans: 
- An `id` must be unique to a single element within the entire HTML document 
  (e.g., id="home"). It is targeted in CSS with `#` and is frequently used as an anchor 
  target or JavaScript hook.
- A `class` is reusable and can be applied to multiple elements (e.g., class="tech-card"). 
  It is targeted in CSS with `.` to share styling across components.

Q20. How does href="#gallery" connect to a section with id="gallery"?
Ans: 
- The hash `#` symbol in an anchor tag's `href` attribute designates an internal 
  fragment identifier (in-page anchor). When the user clicks the link, the browser looks 
  for an element whose `id` exactly matches `gallery` and smoothly scrolls the viewport 
  to that element's coordinates.

Q21. Why should every meaningful image have alt text?
Ans: 
- Accessibility: Screen readers read the `alt` description aloud to visually impaired users.
- Network Fallback: If an image fails to load due to poor connectivity or a broken path, 
  the browser displays the descriptive `alt` text in place of the image.
- Search Engine Optimization (SEO): Search engine crawlers index `alt` text to understand 
  the contextual meaning of graphics.

Q22. What is the difference between an ordered list and an unordered list?
Ans: 
- An ordered list (`<ol>`) displays items with sequential numbering (1, 2, 3... or A, B, C), 
  signifying that sequence and order matter (such as step-by-step algorithms or procedures).
- An unordered list (`<ul>`) displays items with bullet points, used when the order of the 
  items does not change their meaning (such as feature lists or navigation menus).

Q23. Why do form controls need labels? Does an HTML form automatically save responses?
Ans: 
- Form controls need associated `<label for="inputId">` elements so that assistive 
  technologies know what input is expected, and so clicking the label focuses or activates 
  the control, improving usability on small touch screens.
- No, an HTML form alone DOES NOT automatically save responses. It merely collects 
  input values. To persist data, the form must submit an HTTP POST request to a backend 
  server or database API, or use client-side storage mechanisms like LocalStorage/IndexedDB.

Q24. What is the role of a web host? Is a domain name the same as hosting?
Ans: 
- A web host is a networked server infrastructure that stores your website files (HTML, 
  CSS, JS, media) and serves them over the internet via HTTP/HTTPS when visitors request them.
- No, a domain name is not hosting. The domain (e.g., rgipt.ac.in) is human-readable 
  address routing pointing to the server's numeric IP address (like a contact name in a phone), 
  whereas hosting is the physical storage space and compute power where files reside.

Q25. When does a website need a database? Give one example from your project.
Ans: 
- A website needs a database whenever user data must be permanently stored, queried, 
  updated, or shared concurrently across different users and sessions.
- In EcoPulse, a database (e.g., Firebase Firestore or PostgreSQL) would be required if 
  student project proposals submitted through the registration form need to be reviewed, 
  approved, and displayed publicly on a live project directory for other students to explore.

Q26. What is one JavaScript interaction you implemented, and how does it work?
Ans: 
- Interaction: Interactive Campus Carbon & Financial Savings Calculator.
- How it works: Event listeners (`input`) monitor changes on range sliders (monthly kWh 
  consumption and solar share percentage). Upon every adjustment, JavaScript immediately 
  reads the slider values, multiplies them by the national grid carbon emission coefficient 
  (0.82 kg CO2/kWh) and commercial tariff rate, calculates the equivalent number of 
  mature trees planted, and dynamically updates the DOM elements with formatted numbers 
  and animated progress bars in real time without refreshing the page.

Q27. How did you test your website on different screen sizes?
Ans: 
- Using Google Chrome and Microsoft Edge Developer Tools (`Ctrl+Shift+I` -> Device Mode `Ctrl+Shift+M`).
- Tested across standard responsive presets: Mobile (iPhone SE @ 375px, Pixel 7 @ 412px), 
  Tablet (iPad Air @ 820px), and Desktop (1080p and 1440p displays).
- Verified that flex wraps work smoothly, the navigation collapses into a functional hamburger 
  menu, tables scroll horizontally without breaking page width, and buttons have large touch targets.

Q28. What licensing or privacy considerations apply to images and form data on your site?
Ans: 
- Images & Media: All diagrams were custom crafted as original vector SVGs, and audio was 
  programmatically generated, ensuring 100% intellectual property ownership and eliminating 
  copyright licensing violations. External references are attributed properly.
- Privacy Considerations: Forms must never request sensitive passwords or unneeded personal 
  identification. Because this is a laboratory prototype, a visible disclaimer clarifies that 
  no private data is harvested or uploaded to remote cloud servers.
================================================================================
