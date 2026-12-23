# Portfolio: Abdul Sadhika Sultana

## data/portfolio.json schema
- Text: lastUpdated, name, initials, role, value, available, photo, resume, email, github, linkedin, formspree
- Lists of text: highlights, about, certifications, achievements
- skills: {category: [skill]}
- projects: [{title, domain, problem, solution, features[], stack[], evaluation, contribution, limitations, screenshot, demo, repo}]
- capstone: {name, users, problem, architecture[], deployment, evaluation, contribution, limitations, demo, repo, video}
- journey: [{title, type, text}]; education: [{title, text}]; blog: [{title, url}]

Empty fields are hidden. "View case study" appears once a project has problem, features, evaluation, contribution or limitations.

## Edit
Change data/portfolio.json. Put screenshots in assets/ and set e.g. "screenshot":"assets/project1.png".
If you change your name or role, also update the title and meta tags in index.html.

## Run locally
`python -m http.server 8000`, then open http://localhost:8000

## Deploy
Create a public repo (best: sadhika-07.github.io), upload everything with folders, then Settings > Pages > Deploy from a branch > main / root.
After deploying, set og:image in index.html to the full https:// address of the photo.

## Check before submitting
- [ ] Résumé downloads from nav and hero (in the mobile menu for nav)
- [ ] All links open
- [ ] Layout works at 360, 768 and 1280 px; dark mode works
- [ ] Every statement is true
- [ ] resume.pdf contains nothing you want private (such as your phone number)
