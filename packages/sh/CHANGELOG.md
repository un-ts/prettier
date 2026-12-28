# Change Log

## 0.21.0

### Minor Changes

- [#541](https://github.com/un-ts/prettier/pull/541) [`4c420c0`](https://github.com/un-ts/prettier/commit/4c420c0023809faa41a9c8f1fb19feab69a1ab9f) Thanks [@jjloneman](https://github.com/jjloneman)! - fix: 🔧 upgrade `sh-syntax` to `^0.8.7`

  - The `zsh` variant no longer changes `"$#"` to `"$"`.
  - Formatting with a cursor no longer throws.
  - Node.js 18 or later is now required.
  - If your project also depends on `sh-syntax` directly, update it to 0.8 too, since loading 0.7 and 0.8 together can break formatting.
  - Parse errors and syntax tree nodes now use `sh-syntax` 0.8's field names, such as `text` and `pos` instead of `Text` and `Pos`.

## 0.20.2

### Patch Changes

- [#525](https://github.com/un-ts/prettier/pull/525) [`a5ed072`](https://github.com/un-ts/prettier/commit/a5ed07299e50ce01d2b8458d347f483e1c50a8cf) Thanks [@JounQin](https://github.com/JounQin)! - fix: enable `npmPublishProvenance: true` for changesets v3

## 0.20.1

### Patch Changes

- [#523](https://github.com/un-ts/prettier/pull/523) [`3a41234`](https://github.com/un-ts/prettier/commit/3a41234393f1a1da49f6e9e3be8d34bdce6a0a30) Thanks [@JounQin](https://github.com/JounQin)! - fix: republish with provenance due to changesets v3 changes

## 0.20.0

### Minor Changes

- [#520](https://github.com/un-ts/prettier/pull/520) [`02f37a2`](https://github.com/un-ts/prettier/commit/02f37a238c99be80c376b5905dd1f7612b4db492) Thanks [@celluj34](https://github.com/celluj34)! - Add a `simplify` option to remove redundant shell syntax.

## 0.19.0

### Minor Changes

- [#512](https://github.com/un-ts/prettier/pull/512) [`733fcfd`](https://github.com/un-ts/prettier/commit/733fcfd56c008a69df9d91d494ea647deca2092f) Thanks [@jjloneman](https://github.com/jjloneman)! - feat: ✨ support `zsh` dialect by upgrading `sh-syntax` to `^0.6.0`

## 0.18.1

### Patch Changes

- [#507](https://github.com/un-ts/prettier/pull/507) [`52a4625`](https://github.com/un-ts/prettier/commit/52a462512c54735f3cdbb8d0bf3988d260eb4be6) Thanks [@reteps](https://github.com/reteps)! - chore: bump `@reteps/dockerfmt` to v0.5.1

## 0.18.0

### Minor Changes

- [#479](https://github.com/un-ts/prettier/pull/479) [`a607eef`](https://github.com/un-ts/prettier/commit/a607eefef98326071d8c247721faa320b31a516c) Thanks [@JounQin](https://github.com/JounQin)! - feat: better support for `dotenv` and `husky` files out of box

## 0.17.4

### Patch Changes

- [#455](https://github.com/un-ts/prettier/pull/455) [`9f4a401`](https://github.com/un-ts/prettier/commit/9f4a4018fb0c16cfd5777b4fb12aa447d7c7f1c8) Thanks [@JounQin](https://github.com/JounQin)! - fix: fallback to `sh` printer when `dockerfmt` throws

## 0.17.3

### Patch Changes

- [#453](https://github.com/un-ts/prettier/pull/453) [`b44651a`](https://github.com/un-ts/prettier/commit/b44651a38d8f87da584f898fb46db0ec69005725) Thanks [@JounQin](https://github.com/JounQin)! - fix: remove buggy `module-sync` exports field

## 0.17.2

### Patch Changes

- [#436](https://github.com/un-ts/prettier/pull/436) [`560ba3f`](https://github.com/un-ts/prettier/commit/560ba3f1baaf73007366ba7c1285836e15f0db4a) Thanks [@JounQin](https://github.com/JounQin)! - feat: make `dockerfile` default, no fallback needed

- [#442](https://github.com/un-ts/prettier/pull/442) [`dea6b3f`](https://github.com/un-ts/prettier/commit/dea6b3f7dd8f929d35f1615bace58a6130cef6f7) Thanks [@JounQin](https://github.com/JounQin)! - chore: bump `@reteps/dockerfmt` to v0.3.2

## 0.17.1

### Patch Changes

- [#433](https://github.com/un-ts/prettier/pull/433) [`6650f9d`](https://github.com/un-ts/prettier/commit/6650f9d1f24379b9cf167bfadf338ef8a75c4862) Thanks [@reteps](https://github.com/reteps)! - chore: bump `@reteps/dockerfmt`, fix related ESM only usage

## 0.17.0

### Minor Changes

- [#430](https://github.com/un-ts/prettier/pull/430) [`f7e38ae`](https://github.com/un-ts/prettier/commit/f7e38ae6584a42dca99bfdcd5d0237279dcfc865) Thanks [@JounQin](https://github.com/JounQin)! - feat(sh): use `sh-syntax` without experimental flag, remove `mvdan-sh` support

  Please view <https://github.com/mvdan/sh/issues/1145> for more details.

- [#432](https://github.com/un-ts/prettier/pull/432) [`d49d6e5`](https://github.com/un-ts/prettier/commit/d49d6e59151de0e875109fbab9baeb70afa3f090) Thanks [@JounQin](https://github.com/JounQin)! - feat: prototype to use `dockerfmt` as fallback `printer`, you can also use `parser: dockerfile` to enable it specifically

## 0.16.1

### Patch Changes

- [`facf7ac`](https://github.com/un-ts/prettier/commit/facf7acb0eff0520a74de4f8f710c8bdaeeb40e9) Thanks [@JounQin](https://github.com/JounQin)! - fix: incorrect `require` entry types, add `module-sync` entry

## 0.16.0

### Minor Changes

- [#416](https://github.com/un-ts/prettier/pull/416) [`82835c7`](https://github.com/un-ts/prettier/commit/82835c770f07792e97e3667a0e0ea0d5c78c8355) Thanks [@nwalters512](https://github.com/nwalters512)! - fix(sh): exclude `ShellSession` language

## 0.15.0

### Minor Changes

- [#378](https://github.com/un-ts/prettier/pull/378) [`e02bd2f`](https://github.com/un-ts/prettier/commit/e02bd2ffa38add49776eda05bdd408f70fe6e3a3) Thanks [@Kenneth-Sills](https://github.com/Kenneth-Sills)! - add support for file pragmas

## 0.14.0

### Minor Changes

- [#341](https://github.com/un-ts/prettier/pull/341) [`0009cf2`](https://github.com/un-ts/prettier/commit/0009cf220690f33f1059b41578b96602c5a2f18a) Thanks [@JoshuaKGoldberg](https://github.com/JoshuaKGoldberg)! - feat: add `.node-version` and `.nvmrc` support

## 0.13.1

### Patch Changes

- [#274](https://github.com/un-ts/prettier/pull/274) [`73d1099`](https://github.com/un-ts/prettier/commit/73d109967b6450332d705d5441173bcfb2c8ae05) Thanks [@JounQin](https://github.com/JounQin)! - feat: use async parser/printer directly

- [#274](https://github.com/un-ts/prettier/pull/274) [`73d1099`](https://github.com/un-ts/prettier/commit/73d109967b6450332d705d5441173bcfb2c8ae05) Thanks [@JounQin](https://github.com/JounQin)! - feat: remove unnecessary deps

## 0.13.0

### Minor Changes

- [#259](https://github.com/un-ts/prettier/pull/259) [`01b32f0`](https://github.com/un-ts/prettier/commit/01b32f09760a85c16461a3ff541270644c72a31c) Thanks [@JounQin](https://github.com/JounQin)! - feat: upgrade sh-syntax which is much stable now

- [`b4480a1`](https://github.com/un-ts/prettier/commit/b4480a1ba0e94b697cf4637a158b388dc28a9bc0) Thanks [@JounQin](https://github.com/JounQin)! - feat!: support prettier@v3

## 0.13.0-alpha.1

### Minor Changes

- [#259](https://github.com/un-ts/prettier/pull/259) [`01b32f0`](https://github.com/un-ts/prettier/commit/01b32f09760a85c16461a3ff541270644c72a31c) Thanks [@JounQin](https://github.com/JounQin)! - feat: upgrade sh-syntax which is much stable now

## 0.13.0-alpha.0

### Minor Changes

- [`b4480a1`](https://github.com/un-ts/prettier/commit/b4480a1ba0e94b697cf4637a158b388dc28a9bc0) Thanks [@JounQin](https://github.com/JounQin)! - feat!: support prettier@v3

## 0.12.8

### Patch Changes

- [#212](https://github.com/un-ts/prettier/pull/212) [`d5cc092`](https://github.com/un-ts/prettier/commit/d5cc092bd43537358db35f14b93b7f64c079faa1) Thanks [@JounQin](https://github.com/JounQin)! - build: languages from package `linguist-languages` instead

## 0.12.7

### Patch Changes

- [#209](https://github.com/un-ts/prettier/pull/209) [`4b37afd`](https://github.com/un-ts/prettier/commit/4b37afd7097a6f8a12878045d9e3f6d7d3d8702a) Thanks [@JounQin](https://github.com/JounQin)! - feat: new `experimentalWasm` option to use `sh-syntax`

- [#209](https://github.com/un-ts/prettier/pull/209) [`4b37afd`](https://github.com/un-ts/prettier/commit/4b37afd7097a6f8a12878045d9e3f6d7d3d8702a) Thanks [@JounQin](https://github.com/JounQin)! - chore(types): migrate to `type` import

## 0.12.6

### Patch Changes

- [#197](https://github.com/un-ts/prettier/pull/197) [`591f812`](https://github.com/un-ts/prettier/commit/591f812cc3a1669fa7874cf0e14c73ac4acbf47a) Thanks [@JounQin](https://github.com/JounQin)! - feat!: add donate field support

## 0.12.5

### Patch Changes

- [#195](https://github.com/un-ts/prettier/pull/195) [`4414264`](https://github.com/un-ts/prettier/commit/4414264eef7577ebcd02feee2c29ed8a37bc9de6) Thanks [@JounQin](https://github.com/JounQin)! - docs: add Sponsors and Backers sections

## 0.12.4

### Patch Changes

- [#192](https://github.com/un-ts/prettier/pull/192) [`e827f8e`](https://github.com/un-ts/prettier/commit/e827f8e2e49a4c80d4443cfa836943c88be97e91) Thanks [@JounQin](https://github.com/JounQin)! - fix!: revert back to mvdan-sh for now

## 0.12.3

### Patch Changes

- [#188](https://github.com/un-ts/prettier/pull/188) [`537ca77`](https://github.com/un-ts/prettier/commit/537ca7703c289ce24974971b3bd6125871b54089) Thanks [@JounQin](https://github.com/JounQin)! - fix: add missing filepath param for printer

## 0.12.2

### Patch Changes

- [#185](https://github.com/un-ts/prettier/pull/185) [`a6c699e`](https://github.com/un-ts/prettier/commit/a6c699eb586e62dcc9b1a8d3a1b34a9bf8fd4e21) Thanks [@JounQin](https://github.com/JounQin)! - docs(sh): update plugin description

## 0.12.1

### Patch Changes

- [#183](https://github.com/un-ts/prettier/pull/183) [`97cf9c2`](https://github.com/un-ts/prettier/commit/97cf9c2956d08182c7556d52e0c0a3566e91b9e7) Thanks [@JounQin](https://github.com/JounQin)! - fix: construct ShParseError correctly

## 0.12.0

### Minor Changes

- [#180](https://github.com/un-ts/prettier/pull/180) [`702f44a`](https://github.com/un-ts/prettier/commit/702f44a70af261fda02341a8ea90d6973f31f3e6) Thanks [@JounQin](https://github.com/JounQin)! - feat(sh): use sh-syntax + synckit which is stable and faster

### Patch Changes

- [#180](https://github.com/un-ts/prettier/pull/180) [`702f44a`](https://github.com/un-ts/prettier/commit/702f44a70af261fda02341a8ea90d6973f31f3e6) Thanks [@JounQin](https://github.com/JounQin)! - chore: update node engine setting

## 0.11.0

### Minor Changes

- [#169](https://github.com/un-ts/prettier/pull/169) [`ea8ad8d`](https://github.com/un-ts/prettier/commit/ea8ad8d0dccefa3c3728e9cbe97a92a1647d1506) Thanks [@JounQin](https://github.com/JounQin)! - feat: use mvdan-sh again due to sh-syntax unstable yet

## 0.10.2

### Patch Changes

- [`6b0d5d9`](https://github.com/un-ts/prettier/commit/6b0d5d9d57bcf4dbcda83a27dcd0d7d85c281d3d) Thanks [@JounQin](https://github.com/JounQin)! - refactor: use appropriate module for worker

- [#168](https://github.com/un-ts/prettier/pull/168) [`f686714`](https://github.com/un-ts/prettier/commit/f686714f35b45c467d612afd763fafa34a6eeac2) Thanks [@JounQin](https://github.com/JounQin)! - fix: `types` should always come first in `exports`

## 0.10.1

### Patch Changes

- [#163](https://github.com/un-ts/prettier/pull/163) [`2242e88`](https://github.com/un-ts/prettier/commit/2242e884def1ef534a3aae4d6a4af3c4a22a6d0e) Thanks [@JounQin](https://github.com/JounQin)! - fix: upgrade sh-syntax

## 0.10.0

### Minor Changes

- [#159](https://github.com/un-ts/prettier/pull/159) [`c1b25e5`](https://github.com/un-ts/prettier/commit/c1b25e5cf9797d7b9a718466e919fbcd42823ecf) Thanks [@JounQin](https://github.com/JounQin)! - feat: migrate whole project to native ESM with cjs fallback

## 0.9.1

### Patch Changes

- [#157](https://github.com/un-ts/prettier/pull/157) [`4ddbb0b`](https://github.com/un-ts/prettier/commit/4ddbb0bf6a391efa061c1ba51a0d2ce8d90bf4f9) Thanks [@JounQin](https://github.com/JounQin)! - feat: upgrade sh-syntax, parse as AST

## 0.9.0

### Minor Changes

- [#154](https://github.com/un-ts/prettier/pull/154) [`fd19f3a`](https://github.com/un-ts/prettier/commit/fd19f3a069f73279f3e98f1b1edac47588548c8c) Thanks [@JounQin](https://github.com/JounQin)! - feat: use wasm for plugin sh

- [#154](https://github.com/un-ts/prettier/pull/154) [`fd19f3a`](https://github.com/un-ts/prettier/commit/fd19f3a069f73279f3e98f1b1edac47588548c8c) Thanks [@JounQin](https://github.com/JounQin)! - feat: drop umd format support

## 0.8.2

### Patch Changes

- [`3cadfe7`](https://github.com/un-ts/prettier/commit/3cadfe77e8bf5605634e5fdc7874187719911bf6) Thanks [@JounQin](https://github.com/JounQin)! - fix: correct module path with .js extension for ESM

## 0.8.1

### Patch Changes

- [#138](https://github.com/un-ts/prettier/pull/138) [`184ff13`](https://github.com/un-ts/prettier/commit/184ff13d014ad063c8b644fd27f17aca46bc2235) Thanks [@JounQin](https://github.com/JounQin)! - fix: cjs outputs via rollup

## 0.8.0

### Minor Changes

- [`96626a2`](https://github.com/un-ts/prettier/commit/96626a2293dc044d7f159aab9d2b1436246cb5cd) Thanks [@JounQin](https://github.com/JounQin)! - feat: support native esm with exports field

## 0.7.1

### Patch Changes

- [#114](https://github.com/un-ts/prettier/pull/114) [`2e20446`](https://github.com/un-ts/prettier/commit/2e2044646f4a9c69956be76d26424d55ee41c701) Thanks [@JounQin](https://github.com/JounQin)! - fix: add missing since property for languages

## 0.7.0

### Minor Changes

- [#112](https://github.com/un-ts/prettier/pull/112) [`1ddae89`](https://github.com/un-ts/prettier/commit/1ddae89d407e0e728e9b58e4df0f43e2ad02fb92) Thanks [@JounQin](https://github.com/JounQin)! - feat: `switchCaseIndent` and `spaceRedirects`'s default value has been changed to be `true`

- [#112](https://github.com/un-ts/prettier/pull/112) [`1ddae89`](https://github.com/un-ts/prettier/commit/1ddae89d407e0e728e9b58e4df0f43e2ad02fb92) Thanks [@JounQin](https://github.com/JounQin)! - feat: declare all possible options for plugin-sh

## [0.6.1](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.6.0...prettier-plugin-sh@0.6.1) (2021-04-15)

**Note:** Version bump only for package prettier-plugin-sh

# [0.6.0](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.5.0...prettier-plugin-sh@0.6.0) (2020-08-25)

### Features

- correct parse error with loc info ([4f9e584](https://github.com/un-ts/prettier/commit/4f9e584c66842ed2364f679840ab7b9a69da3695))

# [0.5.0](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.4.0...prettier-plugin-sh@0.5.0) (2020-07-20)

### Features

- **prettier-plugin-sh:** support interpreters from shebang ([abd0c09](https://github.com/un-ts/prettier/commit/abd0c090846c75b7feeb97a801dd33d0c505e9e6)), closes [#90](https://github.com/un-ts/prettier/issues/90)

# [0.4.0](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.3.2...prettier-plugin-sh@0.4.0) (2020-04-21)

### Features

- bump mvdan-sh, support more parser/printer options ([513a040](https://github.com/un-ts/prettier/commit/513a040f1c4bf38f62db791f2f1fc2061e8150c8))

## [0.3.2](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.3.1...prettier-plugin-sh@0.3.2) (2020-04-14)

**Note:** Version bump only for package prettier-plugin-sh

## [0.3.1](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.3.0...prettier-plugin-sh@0.3.1) (2020-04-11)

### Bug Fixes

- **prettier-plugin-pkg:** sort files correctly ([1a1a6c8](https://github.com/un-ts/prettier/commit/1a1a6c8e58912d4c89e3da8420c0ca7323682f89))

# [0.3.0](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.2.8...prettier-plugin-sh@0.3.0) (2020-04-02)

### Bug Fixes

- **prettier-plugin-pkg:** add peerDependenciesMeta support ([618875e](https://github.com/un-ts/prettier/commit/618875ee48ab49820c4715a3a746b897333317e2))

### Features

- support prettier 2.0 ([6601e78](https://github.com/un-ts/prettier/commit/6601e78d4e751b4fedc0d4a20537705bb7862792))

## 0.2.8 (2020-01-27)

**Note:** Version bump only for package prettier-plugin-sh

## 0.2.7 (2020-01-27)

**Note:** Version bump only for package prettier-plugin-sh

## 0.2.6 (2020-01-26)

**Note:** Version bump only for package prettier-plugin-sh

## 0.2.5 (2020-01-26)

### Bug Fixes

- **deps:** bump all (dev)Dependencies, migrate Travis CI to GitHub Actions ([a34df06](https://github.com/un-ts/prettier/commit/a34df06b7701bef92c6c8a0566a2c48bd1d25f20))

## [0.2.4](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.2.3...prettier-plugin-sh@0.2.4) (2019-12-01)

### Bug Fixes

- **prettier-plugin-pkg:** support type and funding property ([68abab4](https://github.com/un-ts/prettier/commit/68abab40312520dce01c6b6156b662d1df5c3f4b))

## [0.2.3](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.2.2...prettier-plugin-sh@0.2.3) (2019-11-11)

**Note:** Version bump only for package prettier-plugin-sh

## [0.2.2](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.2.1...prettier-plugin-sh@0.2.2) (2019-10-21)

### Bug Fixes

- **prettier-plugin-sh:** support .env.\* files ([2573431](https://github.com/un-ts/prettier/commit/2573431091843711abce7f09e3f26e663e3439bb))

## [0.2.1](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.2.0...prettier-plugin-sh@0.2.1) (2019-10-06)

**Note:** Version bump only for package prettier-plugin-sh

# [0.2.0](https://github.com/un-ts/prettier/compare/prettier-plugin-sh@0.1.0...prettier-plugin-sh@0.2.0) (2019-10-02)

### Bug Fixes

- **prettier-plugin-sh:** build languages with formatting ([b1c5275](https://github.com/un-ts/prettier/commit/b1c5275))

### Features

- **prettier-plugin-sh:** build languages from linguist definitions ([ffdab4e](https://github.com/un-ts/prettier/commit/ffdab4e))

# 0.1.0 (2019-10-02)

### Features

- first blood based on prettier-plugin-package ([f0e7c74](https://github.com/un-ts/prettier/commit/f0e7c74))
- init prettier shellscript plugin ([14a7329](https://github.com/un-ts/prettier/commit/14a7329))
- **prettier-plugin-sh:** improve type definitions, add more details and test cases ([e99227f](https://github.com/un-ts/prettier/commit/e99227f))
