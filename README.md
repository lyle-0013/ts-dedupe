# Order-preserving dedupe

You need to strip duplicates from an array but keep the original order. Pulling in a massive utility library for one function is a waste of build time and bundle size.

This is just standard TypeScript. No extra dependencies to audit. No heavy node_modules to install. It relies entirely on built-in language features.

```
dedupe.ts
```

Check the test file right next to the source code if you want to see exactly how it behaves.