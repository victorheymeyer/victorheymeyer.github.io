# Job list pages: how to add one

One page per job function: heymeyer.com/job-list/<function>/. One table row per list.
Working example: job-list/product-management/index.html.

Shared by every page, so change them once: job-list/job-list.css and job-list/job-list.js.
This folder starts with an underscore, so GitHub Pages does not publish it.

## Names

| What | Pattern | Example |
|---|---|---|
| Page folder | job-list/<function>/ | job-list/product-management/ |
| Release tag | <short function>-jobs-<metro>-<YYYY-MM> | pm-jobs-seattle-2026-12 |
| Files | <metro>-<function>-jobs-<YYYY-MM-DD> (.xlsx and .csv) | seattle-product-management-jobs-2026-12-26 |

Lowercase, hyphens, no spaces. Every list gets its own release, so its download counts stay separate.

## Add a list (new metro or new date)

1. Save the final Excel file from an ordinary folder such as Documents. Excel stores the folder path inside the file.
2. Create a GitHub release with the tag above and attach the .xlsx and the .csv.
3. In the function's index.html, copy the newest row and paste it above the others.
4. In the new row change: id, data-metro, data-date (YYYY-MM-DD), metro, date, number of jobs, both links and the aria-label.
5. Update the description, og:title and og:description at the top of the page to the new list.
6. Leave older rows in place. The page sorts by date, and the metro filter appears once there are two metros.
7. Run the checks below.

## Add a function

1. Copy job-list/_template/index.html to job-list/<function>/index.html.
2. Replace every {{PLACEHOLDER}}. None may be left.
3. Edit the bullets if they are not true for this function.
4. Run the checks below.

## Checks before publishing

- Each download link matches a real file on the release, letter for letter. Compare with the GitHub API
  (browser_download_url). Do not click the links to test them: every click counts as a download.
- The number of jobs matches the rows in the file.
- The page has no sideways scroll at 390 px wide, and sort and filter work.

## Download counts

https://api.github.com/repos/victorheymeyer/victorheymeyer.github.io/releases shows download_count per file.
After a list is shared, do not replace its files or delete its release or tag: a replaced file starts again at 0.
