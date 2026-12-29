# npm_remove_preserves_absolute_userconfig

## `vp add testnpm2 -- --no-audit`


## `vpt write-file 'dry run.npmrc' dry-run=true`


## `node remove-with-userconfig.cjs`

Keep the absolute --userconfig path intact so npm honors dry-run and leaves testnpm2 in package.json.

```
remove testnpm2 1.0.1

removed 1 package in <duration>
```

## `vpt print-file package.json`

```
{
  "name": "command-remove-npm10",
  "version": "1.0.0",
  "packageManager": "npm@10.9.4",
  "dependencies": {
    "testnpm2": "^1.0.1"
  }
}
```

## `vpt stat-file node_modules/testnpm2/package.json --assert file`

```
node_modules/testnpm2/package.json: file
```
