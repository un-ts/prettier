---
"prettier-plugin-toml": patch
---

fix: format with a `printWidth` above 255

Tombi only accepts a `line-width` from 1 to 255, so every TOML file failed with `invalid tombit config` when `printWidth` was wider. Such a width is now left out, so there is no limit unless your `tombi.toml` sets one. A `printWidth` of 0, which failed the same way, is passed on as 1.
