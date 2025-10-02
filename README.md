# @pandabox/prettier-plugin Bug Reproduction

This repository demonstrates a crash in `@pandabox/prettier-plugin` when formatting TypeScript files with certain type patterns.

## Bug Description

When running Prettier with `@pandabox/prettier-plugin` enabled, it crashes with the error:

```
TypeError: Cannot read properties of undefined (reading 'range')
    at j (file:///.../node_modules/prettier/plugins/estree.mjs:5:1356)
```

## Reproduction Steps

1. Clone this repository
2. Install dependencies:
3. Run Prettier

## Expected Behavior

Prettier should format `subjects.ts` without errors.

## Actual Behavior

Prettier crashes with:

```
[error] subjects.ts: TypeError: Cannot read properties of undefined (reading 'range')
```

## Notes

The same TypeScript code formats successfully when the Panda plugin is disabled
