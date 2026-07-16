# slugkit

[![CI](https://github.com/example-org/slugkit/actions/workflows/ci.yml/badge.svg)](https://github.com/example-org/slugkit/actions/workflows/ci.yml)
![npm](https://img.shields.io/badge/npm-v0.3.1-blue)
![license](https://img.shields.io/badge/license-MIT-green)

Tiny, dependency-free URL slug generator with basic transliteration. Turns
arbitrary text into clean, URL-safe slugs.

```bash
npm install slugkit
```

## Usage

```js
const slugify = require("slugkit");

slugify("Hello World");                 // "hello-world"
slugify("Crème Brûlée");                // "creme-brulee"
slugify("Tom & Jerry");                 // "tom-and-jerry"
slugify("Blog Post Title", { maxLength: 10 }); // "blog-post"
slugify("A B C", { separator: "_" });   // "a_b_c"
```

## Options

| Option      | Type      | Default | Description                              |
|-------------|-----------|---------|------------------------------------------|
| `separator` | `string`  | `"-"`   | Character placed between words.          |
| `lower`     | `boolean` | `true`  | Lowercase the output.                    |
| `strict`    | `boolean` | `false` | Drop anything not `[a-z0-9]` + separator.|
| `maxLength` | `number`  | —       | Truncate without cutting mid-separator.  |

## Development

```bash
npm install
npm test        # runs node:test
npm run build   # bundles src/ -> dist/
npm run lint
```

## Contributing

PRs welcome. CI runs build + tests automatically on every pull request.

## License

MIT
