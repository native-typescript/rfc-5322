# RFC 5322

## File structure

- .devcontainer – Configuration of [Development Containers](https://containers.dev);
- .git – Metadata of the [Git](https://git-scm.com) repository;
- .github – Configuration of [GitHub](https://github.com);
- [.gitignore](https://git-scm.com/docs/gitignore);
- [.npmignore](https://docs.npmjs.com/cli/v7/configuring-npm/npmignore);
- [.vscode](https://code.visualstudio.com/docs/configure/settings#_workspace-settings) – Configuration of [Visual Studio Code](https://code.visualstudio.com);
- [CONTRIBUTING.md](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors);
- node_modules – [Node.js](https://nodejs.org) dependencies;
- [package-lock.json](https://docs.npmjs.com/cli/v7/configuring-npm/package-lock-json) – [npm](https://www.npmjs.com) lock;
- [package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) – Configuration of the [Node.js](https://nodejs.org) project;
- [README.md](https://en.wikipedia.org/wiki/README);
- [tsconfig.json](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) – Configuration of [TypeScript](https://www.typescriptlang.org);

## Development setup

1. Use a [Development Containers](https://containers.dev)-compatible editor to
   open the project. The editor will automatically set up a development
   environment with all the necessary dependencies and tools;
2. Connect to the development container;

## Developing

### TypeScript

[TypeScript](https://www.typescriptlang.org) is used for development.

#### Checking

Run

```
npm run typescript:check
```

to perform type checking.
