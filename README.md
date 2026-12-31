# ecma-exec-conformance

JavaScript fixtures for checking whether tools preserve runtime behavior.

```text
                     Source
     ┌──────────────────┴──────────────────┐
     │                   ┌────────────┬────┴─────┬─────────┐
     │               Transform     Minify     Format      ...
     │                   └────────────┴────┬─────┴─────────┘
     ↓                                     ↓
  Execute                               Execute
     ↓                                     ↓
 Expected ══════════ Compare ═══════════ Actual
```

Give each tool the same original source. Run the original and each output in
fresh environments on the same engine. For example, [this object spread][spread]
should export `[3, 2]` before and after rewriting.

## Using the corpus

- Discover fixtures under [`tests/`](tests/). Read the default export of
  `.mjs` files or `module.exports` of `.cjs` files.
- Export [plain data](AGENTS.md#export-type) or a native Promise that fulfills
  with it. Check that both exports use the same form before awaiting either.
- Use deep equality, e.g. `util.isDeepStrictEqual` in Node.js. Treat `NaN` as
  equal to itself. Distinguish `-0` from `0` and array holes from `undefined`.
- Each fixture has a [JSON sidecar][metadata] named `<filename>.json`.
  `sources`, `topics` and `features` describe the case. Optional
  [`variants`][variants] request extra runs with the same expected result.

[spread]: tests/expressions/object-literal/getter-rebinds-next-spread.mjs
[metadata]: tests/expressions/object-literal/getter-rebinds-next-spread.mjs.json
[variants]: tests/classes/public-fields/constructor-parameter-shadowing.mjs.json
