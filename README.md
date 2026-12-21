# SalesLens | Retail sales analysis

Which city earns the most revenue? Which product category drives sales? How do order counts and gross profit vary across the business?

## Run in Google Antigravity

1. Extract the ZIP. Open the sales-lens folder as your project in Antigravity.
2. Open index.html in your browser by double-clicking it in your file manager. There are no packages, API keys or database to install.
3. Edit the HTML, CSS or JavaScript in index.html, save and refresh the browser.

Try selecting Surat and Audio. You should see 35 orders, ₹1,30,413 revenue and ₹38,830 gross profit. Change the chart to Orders, then export the selection. Import that CSV to analyse just those orders. Reload to restore the demo.

## Method and findings

Each row is one single-category order. Revenue equals units times selling price. Gross profit subtracts units times unit cost. Gross margin divides total gross profit by total revenue. The app filters before grouping by month, category and city. Months without rows show zero.

The fictional 2025 dataset contains 794 orders, ₹27,40,067 revenue and ₹8,39,163 gross profit. Pune leads with ₹6,20,645 revenue. Wearables generate 49.2% of revenue. December has the highest sales at ₹3,82,348. These figures illustrate the software only. Expenses, taxes and returns are excluded.

## Your own data

Use sample.csv as a template. The same demo data is embedded in index.html for offline use. Editing the CSV requires importing it again. Use 1–50,000 UTF-8 rows from a single year with no quoted fields or embedded commas.

```csv
date,city,category,units,price,cost
2025-01-12,Surat,Audio,2,1499,950
```

Use YYYY-MM-DD dates, simple names starting with a letter (up to 40 characters), 1–10,000 units and whole rupees per unit (up to seven digits, positive price and nonnegative cost). Imports stay in memory. Keep private sales data outside your repository.

## GitHub

Create an empty repository named sales-lens on GitHub. Open a terminal inside the extracted folder. Replace YOUR-USERNAME in the remote URL before running these commands with Git installed and your GitHub account authenticated.

```sh
git init
git add index.html README.md sample.csv test.cjs .gitignore
git commit -m "Add SalesLens retail analytics dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sales-lens.git
git push -u origin main
```

For a live demo, enable GitHub Pages from the main branch and root folder if available for your repository. Keep index.html at the repository root.

## Tests

Run `node test.cjs` with Node.js 18 or newer. The test uses simulated browser elements to check totals against the CSV, filters, monthly bar count, export and reimport, invalid input, empty selections and reset.
