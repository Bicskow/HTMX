# Installing HTMX

## Overview

The fastest way to get started with HTMX is to create an HTML file that includes a
`<script>` tag linking to the HTMX library via a CDN. No build tools or package
managers are required.

## Steps

1. Create an HTML file called `index.html`.
2. Add a `<script>` tag that links to the HTMX CDN:
   `https://unpkg.com/htmx.org@2.0.2`

## Example `index.html`

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Working with HTMX</title>
    </head>
    <body>
        <h1>Hello from HTMX!</h1>
        <script src="https://unpkg.com/htmx.org@2.0.2"></script>
    </body>
</html>
```

## Notes

- The CDN link is the quickest setup option — ideal for learning and prototyping.
- For production, consider pinning a specific version (e.g. `@2.0.2`) to avoid
  unexpected breaking changes, or self-host the library.
- HTMX adds custom attributes (e.g. `hx-get`, `hx-post`, `hx-target`) to standard
  HTML elements to enable AJAX, CSS transitions, WebSockets, and more.
