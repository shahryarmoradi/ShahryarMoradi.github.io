# Complete GitHub Pages Setup Instructions

## A. Create the GitHub account

1. Go to https://github.com/signup
2. Use a professional email address and try the username **ShahryarMoradi**.
3. Confirm the email address.
4. Turn on two-factor authentication under **Settings > Password and authentication**.

If `ShahryarMoradi` is unavailable, choose a short professional alternative such as `Shahryar-Moradi` or `SMoradi-OR`. The repository name and website address must use the final username.

## B. Create the website repository

1. Sign in to GitHub and click the **+** button at the top right.
2. Select **New repository**.
3. Repository name: `ShahryarMoradi.github.io`
4. Visibility: **Public**.
5. Do not add a README, .gitignore, or licence because this package already contains the site files.
6. Click **Create repository**.

Important: if the GitHub username is different, replace `ShahryarMoradi` in the repository name with the exact username. For example, username `SMoradi-OR` requires repository `SMoradi-OR.github.io`.

## C. Upload this website

1. Open the new repository.
2. Click **uploading an existing file**, or **Add file > Upload files**.
3. Unzip the downloaded package on the computer.
4. Drag all items inside the `ShahryarMoradi.github.io` folder into GitHub. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and the entire `assets` folder. Do not upload only the outer folder.
5. In **Commit changes**, enter `Initial academic website`.
6. Click **Commit changes**.

## D. Turn on GitHub Pages

1. In the repository, open **Settings**.
2. In the left sidebar, select **Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Click **Save**.
6. Wait approximately 1-5 minutes and refresh the Pages screen.
7. Open `https://ShahryarMoradi.github.io`.

It can occasionally take longer for a first deployment. Check the repository's **Actions** tab if the site does not appear.

## E. Verify the first publication

Check these items on both a computer and phone:

- Photo appears and is cropped correctly.
- The CV button opens the PDF.
- Google Scholar, ORCID, LinkedIn, and ResearchGate links work.
- The mobile Menu button opens the navigation.
- The email address opens a new email message.

## F. Optional custom domain later

A custom domain such as `shahryarmoradi.com` is optional and normally costs roughly CAD 15-30 per year, depending on the registrar and domain. The GitHub address remains free. If a custom domain is purchased later, configure it through **Settings > Pages > Custom domain** and follow the registrar's DNS instructions. Do not change the website files first.

## G. Privacy choices already applied

The public website includes the professional email and institution. The CV is downloadable because the user requested a CV-based profile. The website itself does not display the street address, immigration status, references' contact details, or personal phone number. Those remain present in the supplied CV PDF. If those details should not be public, replace `assets/Shahryar_Moradi_CV.pdf` with a public-facing CV that removes them.
