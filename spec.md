# Goutham Raj Portfolio

## Current State
The portfolio is built with React + TypeScript + Tailwind CSS (T3 Glass theme). It has sections: Hero, About, Skills, Experience, Projects, Awards, Certifications, Publications, Education, Contact. The design uses purple/pink frosted glass cards on a dark navy background.

## Requested Changes (Diff)

Based on a professional recruiter review, these changes must be applied:

### Add
- **"Download Resume" button in the Navbar** — prominently placed next to GitHub/LinkedIn buttons. Link to `/assets/Gouthamraju_1Page_Full.pdf`. Style it with amber/gold color to stand out.
- **Problem-Solution narratives on project cards** — each card description should lead with the challenge/problem, then the solution and measurable outcome. Use action verbs: Developed, Architected, Designed, Engineered, Optimized.
- **MuleSoft highlight in Skills section** — add a dedicated "MuleSoft & Integration" category card that prominently features MuleSoft with a special "Niche Skill" badge next to it to differentiate from generalists.
- **GitHub activity section** — add a "GitHub Activity" row in the About section (or Contact section) with a link to GitHub profile and note showing active repositories count (use a static display showing the GitHub contribution graph image from `https://ghchart.rshah.org/Goutham296` as an `<img>` tag).
- **LinkedIn prominent placement** — already in nav, but add to the contact links (already exists, keep it).

### Modify
- **Project descriptions** — rewrite all 4 project card descriptions to follow Problem → Solution → Result narrative with strong action verbs. Keep tech stack tags. Ensure GitHub links are clearly visible as green buttons on every card.
- **Skills section** — restructure the 6 skill cards to have clearer category groupings. Move MuleSoft out of "Tools & Databases" into its own highlighted card called "MuleSoft & Integration" with a purple/pink special border. Remove any generic/basic skills like "HTML/CSS" (keep it if relevant to role, but de-emphasize). Add a special "★ Niche Skill" label on the MuleSoft card.
- **Navbar** — add "Resume" button (amber colored) between GitHub and LinkedIn buttons. This makes resume immediately accessible to recruiters landing on the page.
- **Project card footer** — ensure every project has a clearly visible GitHub button (green color) as the primary action. The "Case Study" button should be secondary.
- **Copy refinement** — use action verbs throughout: change passive language like "I worked on" to "Engineered", "Developed", "Architected", "Optimized", "Deployed", "Integrated". The current copy is already reasonably good, but make it more punchy.

### Remove
- **Progress bars** — there are no skill progress bars currently (good). Confirm none are accidentally added.
- **Generic skills** — remove "HTML / CSS" from Web & APIs card if it looks too basic. Keep all ML, Python, Flask, Selenium, MuleSoft, Git.

## Implementation Plan

1. **Navbar update**: Add "Resume" amber button in the nav between GitHub and LinkedIn.
2. **Skills section restructure**: Create a new "MuleSoft & Integration" skill card with special border and "★ Niche" badge. Remove HTML/CSS tag from Web & APIs.
3. **Project descriptions rewrite**: Rewrite the `desc` field in all 4 PROJECTS entries to follow Problem → Solution → Result format with action verbs.
4. **GitHub activity widget**: In the About section, after the personal info grid, add a GitHub activity row with a link to `https://github.com/Goutham296` and embed `<img src="https://ghchart.rshah.org/Goutham296" alt="GitHub Contributions" />` in a styled card.
5. **Visual polish**: Ensure all section headings use action-oriented language. Make the resume download button highly visible in both navbar and hero section.
