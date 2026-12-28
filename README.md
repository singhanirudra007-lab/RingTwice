# RingTwice

A retro **Ring to Book** button for portfolios and websites. Drag any digit clockwise, let the dial return, then drag again. The second drag opens a Cal.com page in the same tab. Both drags can use the same digit.

![Burgundy Ring to Book button with a brass rotary dial and two progress lights](assets/preview.png)

The widget runs in the browser with plain JavaScript, CSS and SVG. It needs no package installation, build step, database, API key or email server. Visitors choose a time and complete their booking on Cal.com.

[Quick start](#quick-start) · [Upload to GitHub](#upload-to-github) · [Publish with GitHub Pages](#publish-with-github-pages) · [Embed on a website](#embed-on-a-website) · [Options](#options) · [Troubleshooting](#troubleshooting)

## Quick start

1. Extract the ZIP and open the `ringtwice` folder.
2. Open `index.html` in a current browser. Keep `embed.js` beside it.
3. Try the dial. The demo opens **https://cal.com/** by default.
4. To send visitors to your own calendar, copy a public booking link from your Cal.com account. A profile link shows your event types. A specific event link takes visitors directly to that event.
5. Open `index.html` in a text editor and replace the value of `data-cal` with your full public URL. Change the fallback link inside `<noscript>` to match. Save and refresh.

For example, a personalized demo could contain these lines. Replace `your-name/30min` with your actual Cal.com path.

```html
<script src="./embed.js" data-cal="https://cal.com/your-name/30min" data-width="570" data-demo></script>
<noscript><a href="https://cal.com/your-name/30min">Book a call</a></noscript>
```

**Before sharing**, open your link in a private browser window to make sure it shows the right event and available times. Set the duration, schedule, booking questions and notifications in Cal.com. The dial does not collect contact details or send email. A visitor must finish scheduling on Cal.com for a booking to exist.

### Optional local server

If you prefer testing over HTTP and have Python 3 installed, run this in the extracted folder.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows you can use `py -m http.server 8000 --bind 127.0.0.1`. Open [localhost:8000](http://127.0.0.1:8000/) and press Ctrl+C in the terminal when finished.

## Upload to GitHub

### Using the GitHub website

1. Sign in and [create a repository](https://github.com/new). A suggested name is `ringtwice`.
2. Choose **Public** if you want to share the code and use GitHub Pages on a free personal account. Leave the initial README and .gitignore options unchecked because this project includes both.
3. Click **Create repository**. On the empty repository page, select **uploading an existing file**. In a populated repository, use **Add file → Upload files**.
4. Open the extracted folder. Drag its **contents** into the upload area, including the entire `assets` folder. Do not upload the ZIP itself. If your file manager hides `.gitignore`, enable hidden files or add it later.
5. Confirm that `index.html`, `embed.js` and `README.md` are at the top level. Keep the screenshot at `assets/preview.png`.
6. Enter a commit message such as `Add RingTwice` and click **Commit changes**. The README and screenshot should appear on the repository home page.

### Using Git instead

Start with an empty GitHub repository. Open a terminal inside the extracted folder, replace `YOUR-USERNAME` and the repository name as needed, then run the following commands.

```sh
git init -b main
git add .gitignore README.md index.html embed.js assets/preview.png
git commit -m "Add RingTwice"
git remote add origin https://github.com/YOUR-USERNAME/ringtwice.git
git push -u origin main
```

## Publish with GitHub Pages

This optional step gives you a public demo and a script URL other people can use.

1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then click **Save**.
4. Wait for the deployment to finish. Check **Actions** for progress. Open the site link shown in **Settings → Pages**.
5. Visit the demo and check the dial. Then open the same URL with `embed.js` appended. You should see JavaScript source.

For a standard project repository called `ringtwice`, the URLs follow this pattern.

| Resource | Example URL |
| --- | --- |
| Demo | `https://YOUR-USERNAME.github.io/ringtwice/` |
| Script | `https://YOUR-USERNAME.github.io/ringtwice/embed.js` |

Use the actual Pages address if you chose a different repository name, a user site or a custom domain. A GitHub file-view URL containing `/blob/` serves an HTML page and will not work as the script source.

## Embed on a website

### Option A — Copy one snippet from a published repository

Paste the snippet into the page body where you want the button to appear. In a website builder, use a custom HTML block that permits JavaScript. Replace the example script URL with the published Pages URL and use your own Cal.com event link.

```html
<script
  src="https://YOUR-USERNAME.github.io/ringtwice/embed.js"
  data-cal="https://cal.com/your-name/30min"
></script>
```

Everyone can use the same script URL with a different `data-cal`. The calendar belongs to the person whose link is in that attribute. Only load scripts from a host you trust. Updates to the hosted file can affect every site that embeds it.

### Option B — Host a copy on your own site

Copy only `embed.js` into the same directory as your HTML page. Then paste this tag in the body. There is no need to copy the demo background or screenshot.

```html
<script src="./embed.js" data-cal="https://cal.com/your-name/30min"></script>
```

Use `/embed.js` if you placed the file at the domain root. The script inserts the button at the script tag's position. Keep it as a regular script inside the page body. Avoid putting it in the head or marking it as a module.

## Options

| Attribute | Default | Behavior |
| --- | --- | --- |
| `data-cal` | `https://cal.com/` | Full HTTPS profile or event URL on cal.com. Other domains are rejected. |
| `data-width` | `460` | Maximum width in pixels, limited to 280–620. The button shrinks to fit its container. |
| `data-sound` | On | Set to `off` to start with dial clicks muted. |
| `data-demo` | Absent | Shows a sound toggle fixed to the top-right corner of the viewport. Omit on portfolio pages. |

For a smaller, silent button, use the following snippet.

```html
<script src="./embed.js" data-cal="https://cal.com/your-name/30min"
        data-width="380" data-sound="off"></script>
```

Each script tag creates an independent dial. Use a separate tag for each event. The widget uses Shadow DOM to isolate its internal styles. Edit `embed.js` to change the dial itself and `index.html` to change the demo page.

## Check the interaction

- **Mouse or touch** — Drag a number clockwise and release. One indicator should light up. Wait for the dial to return and drag again. Confirm that the browser opens the configured URL.
- **Direct click** — Click the title. The button stays the same size and highlights “Drag twice to dial” without counting a drag.
- **Keyboard** — Tab to a numbered button. Press Enter or Space, wait for the dial to return, then press again.
- **Reduced motion** — With reduced motion enabled, the reminder skips the shake and the dial returns immediately.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The Cal.com homepage opens | Set `data-cal` on the script tag in the page you're actually using. The demo and each embed have separate settings. |
| The button is missing | Open the script URL directly. Check the path and capitalization, verify the browser permits JavaScript, and look for an invalid URL or blocked script in the developer console. |
| GitHub Pages returns 404 | Verify the deployment succeeded, the selected branch is correct and `index.html` is in the publishing root. Include the repository name in project site URLs. |
| The site builder strips the script | Use its custom-code feature. If it blocks scripts or confines navigation to a restricted iframe, link to the published demo instead. |
| The calendar opens but no email arrives | Confirm the visitor completed a booking. Check the event owner's Cal.com bookings, notification settings and spam folder. |
| Changes are missing | Confirm the latest commit was deployed and refresh without the browser cache. |

## Files

- `index.html` — Demo page and editable destination.
- `embed.js` — Reusable button, styling, dial sounds and interaction logic.
- `assets/preview.png` — Screenshot displayed in this README.
- `README.md` — Setup, publishing and integration guide.
- `.gitignore` — Excludes common local files, archives and environment settings.
