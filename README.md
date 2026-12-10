# Naveen Kumar S — Developer Portfolio

Personal portfolio website for **Naveen Kumar S**, Junior Full Stack Developer specializing in Python, Django, MySQL, HTML5, CSS3, JavaScript, and Bootstrap.

## Project Structure

```text
auspify-task1-portfolio/
├── index.html                          # Semantic HTML5 multi-section portfolio
├── css/
│   ├── styles.css                      # Minimal light-first CSS3 design system (source)
│   └── styles.min.css                  # Minified CSS3 bundle used by index.html
├── js/
│   ├── main.js                         # Vanilla JS navigation, filters, modals & validation (source)
│   └── main.min.js                     # Minified JS bundle used by index.html
├── assets/
│   └── Naveen-Kumar-Resume.pdf         # Downloadable resume PDF
└── README.md                           # Project documentation
```

## Features

- Sticky responsive Bootstrap 5 navigation bar with active-section highlighting
- Hero section with headline, subheading, primary CTAs, and developer summary card
- About Me, filterable Technical Skills, Featured Projects, and interactive Project Details
- Internship Experience (VDart Academy), Education Timeline, Certifications & Training, and Professional Strengths
- Working PDF Resume Download and in-page Resume Preview modal
- Direct Contact links, clipboard copy action, and validated `mailto:` contact form

## Running Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Updating Assets

- **Resume PDF:** Replace `assets/Naveen-Kumar-Resume.pdf` with your latest exported PDF keeping the same filename.
- **Project Screenshots:** Add verified project screenshots under `assets/` and link them in `index.html` if desired.
