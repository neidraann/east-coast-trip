# East Coast Trip student fundraising site

A small static site: a home page listing every participating student (in a new random order each visit) and one page per student with their story and a link to their own donation page on the trip site. The site never collects money.

## Adding or changing a student
Edit **students.js** only. Instructions are at the top of that file. Photos go in the `photos` folder.

Each student's shareable link is `student.html?s=<id>`, for example `student.html?s=kenzlie`.

## Privacy
- First names only; photos optional; each parent approves their student's page before `approved: true` is set.
- Pages carry a `noindex` tag so search engines are asked not to list them.
- Take the site down when everyone's trip is paid (delete the repository or turn off GitHub Pages).
