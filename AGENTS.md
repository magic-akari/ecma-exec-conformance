# Working on ecma-exec-conformance

Read the [consumer contract](README.md) before adding fixtures. This repository
holds executable examples and metadata. Keep runners, tool configurations,
generated output and pass/fail reports outside the corpus.

## Select and reduce cases

- Select cases where a tool turns valid JavaScript into invalid code or
  changes its runtime behavior. Look for regressions in transforms,
  minification, formatting, parsing and code generation. Even a simple
  parse-and-print round trip can expose a bug.
- Trace regression tests and fixes back to the original report. Identify the
  operation that triggered the bug and the observable effect that exposed it.
- Write a small, self-contained example with neutral names and data. Preserve
  evaluation order, scope and the triggering syntax. If a reduction is
  uncertain, try both versions with the affected tool when available.
- Preserve meaningful parentheses, comments, escapes, line breaks and strict
  mode. Avoid bulk formatting fixtures.
- Search by source URL, syntax and behavior. Merge equivalent cases and retain
  useful references. Keep adjacent cases when a specific incorrect rewrite
  could pass one and fail the other.

For example, [a call on the right-hand side][call] exposes repeated evaluation
through a call counter. The [variable form][value] isolates the identity of
the assignment result. Replacing the call with a variable loses coverage.

[call]: tests/expressions/arrow-functions/object-assignment-call.mjs
[value]: tests/expressions/arrow-functions/object-assignment-result.mjs

## Write the fixture

- Use `tests/<category>/<syntax>/<behavior>.mjs`. Reuse a syntax directory
  and choose a short kebab-case name. Use `.cjs` when CommonJS semantics
  matter. Focus on JavaScript for now. JSX and TypeScript are deferred.
- Keep execution deterministic and bounded. Avoid dependencies, file and
  network access, randomness, wall-clock timing and host-specific error text.
- Record evaluation order by pushing events into an array. Test identity
  inside the fixture and export the boolean. Catch expected exceptions or
  rejections and export a stable observation such as `error.name`. Leave
  unexpected failures visible.

## Export type

Use the simplest `Output` that captures the behavior, e.g. `count` or
`{ value, calls }`. Only the top-level result may be a native Promise.

```ts
type Value =
  | null | undefined | boolean | number | bigint | string
  | Value[]
  | { [key: string]: Value };

type Output = Value | Promise<Value>;
```

Keep the data acyclic. Use plain objects with own string keys and data
properties. Arrays may have holes. Keep functions, proxies, accessors and
class instances inside the fixture. For example, export `map.size` or
`[...map]` to observe a Map, or export a getter's result and call count.
For async cases, preserve call and await order.

## Record provenance

Append `.json` to the full fixture name. Keep all three required arrays nonempty.

- `sources` contains verified, full HTTPS URLs. Lead with the original issue
  when available, then the relevant PR, commit or revision-pinned test. For
  equivalent sources, prefer SWC, Babel, esbuild, TypeScript, Terser, Biome
  and Bun, in that order.
- `topics` records where the problem surfaced. Use `parser`, `transform`,
  `minify`, `codegen` or `format`.
- `features` names the syntax and behavior involved. Reuse existing
  kebab-case tags.

Add `variants` only when the native result remains correct for every requested
mode. For example, omit `{"classFields": "assign"}` when assignment would
invoke an inherited setter and change the result.

## Verify the pair

Run the original in its declared module mode. Check that its export is stable
and would expose the suspected mistake. When available, run an external
consumer against the local checkout. Keep a valid reproducer even when a
tool still fails it.

Commit each fixture with its metadata and group related changes by syntax or
behavior.
