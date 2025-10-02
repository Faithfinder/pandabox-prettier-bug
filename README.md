# @pandabox/prettier-plugin Bug Reproduction

This repository demonstrates a crash in `@pandabox/prettier-plugin` when formatting TypeScript files with certain type patterns.

## Bug Description

When running Prettier with `@pandabox/prettier-plugin` enabled, it crashes with the error:

```
TypeError: Cannot read properties of undefined (reading 'range')
    at j (file:///.../node_modules/prettier/plugins/estree.mjs:5:1356)
```

## Affected Patterns

The plugin crashes when encountering TypeScript files with:

1. **Mapped types with indexed access types**: `{ [K in keyof T]: ... }[keyof T]`
2. **Complex generic constraints**: `T extends Partial<Record<string, Record<string, unknown>>>`
3. **Type intersections with generics**: `K extends string ? Model<T[K], K> : never`

## Reproduction Steps

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```
3. Run Prettier:
   ```bash
   npm run prettier
   ```

## Expected Behavior

Prettier should format `subjects.ts` without errors.

## Actual Behavior

Prettier crashes with:

```
[error] subjects.ts: TypeError: Cannot read properties of undefined (reading 'range')
```

## Workaround

The issue can be worked around by:

1. **Option 1**: Remove the plugin from `prettier.config.mjs`:
   ```js
   export default {
     plugins: [],  // Remove "@pandabox/prettier-plugin"
     printWidth: 120,
   };
   ```

2. **Option 2**: Add the problematic files to `.prettierignore`:
   ```
   subjects.ts
   ```

## Environment

- **@pandabox/prettier-plugin**: 1.0.0
- **prettier**: 3.6.2
- **Node.js**: 22.x
- **Package Manager**: pnpm 10.x

## Files

- `subjects.ts` - TypeScript file that triggers the crash
- `prettier.config.mjs` - Prettier configuration with Panda plugin
- `package.json` - Minimal dependencies

## Notes

The same TypeScript code formats successfully when:
- The Panda plugin is disabled
- The file is formatted outside of the project directory without the plugin
- Using vanilla Prettier without any plugins

This suggests the issue is specifically with how `@pandabox/prettier-plugin` processes certain TypeScript AST nodes.
