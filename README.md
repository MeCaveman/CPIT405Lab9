# CPIT405 Lab 9 — Ajax with PHP (JSON)

Student: Osama Mazhud Alghamdi  
Student ID: 2336767

Source: https://cpit405.gitlab.io/labs/lab-11/

## Files

- `index.html` — the page and request button.
- `script.js` — asynchronous XMLHttpRequest, JSON parsing, console output, and DOM update.
- `data.php` — PHP associative arrays encoded as JSON.
- `style.css` — page styling.

## Local testing

With PHP installed, open a terminal in this folder and run:

```sh
php -S localhost:8000
```

Open http://localhost:8000/ in your browser. Open Developer Tools (F12), select Console, and click **Load student totals**. The page should show Mohammad (4) and Fahad (3.5), and the console should show the raw JSON response, parsed array, and a table. In the Network tab, `data.php` should return HTTP 200 and `application/json`.

Expected JSON:

```json
[{"Name":"Mohammad","Total":4},{"Name":"Fahad","Total":3.5}]
```

Alternatively, place this folder under XAMPP's `htdocs` directory, start Apache, and open http://localhost/CPIT405Lab9/.

This implementation covers the individual lab assessment. The separately described project-specific MVC/database homework is not included.
