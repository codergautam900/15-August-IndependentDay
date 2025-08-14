`markdown

🇮🇳 15 August Tribute Project

<p align="center">
  <img src="preview.png" alt="Project Homepage" width="700"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Live-brightgreen" alt="Status"/>
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License"/>
  <img src="https://img.shields.io/badge/Responsive-✔-blue" alt="Responsive"/>
</p>

---

🔗 Links

- Live Demo: https://15-august-project.netlify.app  
- Source Code: https://github.com/codergautam900/15-August-IndependentDay.git
---

📖 Table of Contents

- Project Overview  
- Key Features  
- Tech Stack  
- Installation & Setup  
- Usage  
- Project Structure  
- Customization  
- Contributing  
- License  
- Contact  

---

🪷 Project Overview

This is a single-page, fully responsive tribute to India’s Independence Day.  

Built with semantic HTML, modern CSS, and vanilla JavaScript, it combines:

- A waving tricolor hero section  
- Audio playback of the national anthem  
- An inspirational quote carousel  
- A filterable gallery of freedom fighters  
- A scroll-reveal timeline of historic milestones  
- Canvas-based confetti effects  
- A dark/light mode toggle  

Every element is handcrafted to deliver a polished, engaging experience on desktop and mobile.

---

🎯 Key Features

- Waving Flag Animation  
  Smooth CSS keyframe animation replicating the Indian tricolor.  

- Anthem Playback  
  Play/pause control for the national anthem with a visual indicator and confetti burst.  

- Quote Carousel  
  Auto-rotating slider with manual navigation for motivational freedom quotes.  

- Filterable Gallery  
  CSS Grid layout presenting freedom fighters and heritage images; filterable by category.  

- Scroll-Reveal Timeline  
  Intersection Observer API reveals key events and leaders as you scroll.  

- Canvas Confetti  
  Celebration effect synced to anthem playback for a festive touch.  

- Dark & Light Modes  
  Theme toggle with CSS variables and localStorage persistence.  

- Fully Responsive  
  Mobile-first design with optimized breakpoints for all screen sizes.

---

🔧 Tech Stack

| Layer        | Technologies & APIs                                 |
| ------------ | --------------------------------------------------- |
| Markup       | HTML5 (semantic elements)                           |
| Styling      | CSS3 (variables, Flexbox, Grid, keyframes)          |
| Behavior     | Vanilla JavaScript (ES6 modules)                    |
| Animations   | CSS Animations, Intersection Observer API           |
| Effects      | HTML5 Canvas API                                    |
| Audio        | HTML5 Audio API                                     |
| State        | localStorage                                        |

---

⚙ Installation & Setup

Follow these steps to run the project locally:

1. Clone the repository  
   `bash
   git clone https://github.com/codergautam900/15-August-IndependentDay.git
2. Navigate into the directory  
   `bash
   cd 15-august-project
   `
3. Install a static server (optional but recommended)  
   `bash
   npm install -g http-server
   `
4. Start the server  
   `bash
   http-server
   `
5. Open in browser  
   Visit https://15-august-project.netlify.app   to view the project.

> Note: Some scroll-reveal and audio features require a server context. Opening index.html directly might disable them.

---

🚀 Usage

- Click the play icon in the hero section to start the anthem and trigger confetti.  
- Navigate quotes using the carousel arrows or let them auto-rotate.  
- Filter gallery items by clicking category buttons (All, Flags, Fighters, Heritage).  
- Scroll down to reveal the timeline entries.  
- Toggle between dark and light modes using the switch in the header.

---

📂 Project Structure

`plaintext
15-august-project/
├── index.html               # Main HTML entry point
├── style.css                # Core styles and theme variables
├── main.js                  # Carousel, gallery, timeline, confetti & theme logic
├── national-anthem.mp3      # Audio file for the national anthem
├── babasheb.jpeg            # Gallery image: Dr. B. R. Ambedkar
├── bagatsingh.jpeg          # Gallery image: Bhagat Singh
├── flag.jpeg                # Hero section flag asset
├── mahatama gandhi.jpeg     # Gallery image: Mahatma Gandhi
├── Rani Lakshmi Bai.jpeg    # Gallery image: Rani Laxmibai
├── subhaschandrabose.jpeg   # Gallery image: Subhas Chandra Bose
├── homepage-screenshot.jpeg # Screenshot for README
├── README.md                # Project documentation
└── LICENSE                  # MIT License
`

---

🔄 Customization

- Homepage Screenshot  
  Replace preview.jpeg with your own image to showcase the live site.  

- National Anthem  
  Swap out national-anthem.mp3 and update the <audio> source in index.html.  

- Quotes  
  Edit the quotes array in main.js to change carousel messages.  

- Gallery Items  
  Add or remove <div class="gallery-item" data-item="..."> blocks in index.html and include corresponding images.  

- Timeline Entries  
  Insert new <div class="timeline-item"> sections within the timeline container.  

- Theme Colors  
  Modify CSS variables in style.css to adjust primary and accent colors.

---

🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository  
2. Create a branch (git checkout -b feature/your-feature)  
3. Commit your changes (git commit -m "Add your feature")  
4. Push to your fork (git push origin feature/your-feature)  
5. Open a Pull Request  

Please adhere to existing coding conventions and include clear comments.

---

📜 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

📬 Contact

Gautam Sagar  
📞 7900503595  
✉ gateaspirant8650@gmail.com  
🐙 https://github.com/codergautam900  

Built with pride to celebrate the spirit of freedom. Jai Hind! 🇮🇳🎉
`