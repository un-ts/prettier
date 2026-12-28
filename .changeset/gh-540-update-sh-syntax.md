---
"prettier-plugin-sh": minor
---

fix: 🔧 upgrade `sh-syntax` to `^0.8.7`

- The `zsh` variant no longer changes `"$#"` to `"$"`.
- Formatting with a cursor no longer throws.
- Node.js 18 or later is now required.
- If your project also depends on `sh-syntax` directly, update it to 0.8 too, since loading 0.7 and 0.8 together can break formatting.
- Parse errors and syntax tree nodes now use `sh-syntax` 0.8's field names, such as `text` and `pos` instead of `Text` and `Pos`.
