# Accessible Multi-Page Portfolio

## Pages
- `index.html` - Home
- `about.html` - About and skills
- `projects.html` - Projects
- `contact.html` - Accessible contact form
- `css/styles.css` - Shared responsive stylesheet

## Accessibility
This skeleton includes:
- Semantic HTML5 landmarks: `header`, `nav`, `main`, `section`, `article`, and `footer`
- A keyboard-accessible skip link
- Visible keyboard focus indicators
- Logical heading hierarchy
- Descriptive labels for every form control
- Native HTML validation
- `aria-current` for the active navigation page
- `aria-live`/`role="status"` for form status messages
- Reduced-motion support
- Responsive layouts
- No color-only information
- Sufficiently strong text and control contrast

## SEO
Each page has:
- Unique `<title>`
- Unique meta description
- UTF-8 and responsive viewport declarations
- Author and robots metadata
- Canonical URL
- Semantic page structure

## Important
Replace `https://example.com/...` with the real deployed URL before publishing.

The contact form uses `/submit-contact` as a placeholder endpoint. Connect it to a real server-side form handler before production use.

No static HTML/CSS project can honestly guarantee a Lighthouse score of exactly 100 in every environment. Lighthouse can also be affected by hosting, third-party resources, HTTPS, server response, and deployment configuration. This structure is designed to satisfy the major accessibility and SEO requirements without unnecessary third-party dependencies.
