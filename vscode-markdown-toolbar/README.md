# Markdown Writing Toolbar

A small VS Code extension that adds Markdown formatting buttons to the editor title bar.

## Features

- Bold, italic, strikethrough, and inline code
- Insert links and images (uses selected text as the label)
- Add or remove a level-two heading, bullet-list marker, or quote marker
- Wrap selected text in a fenced code block

## Run from this repository

1. Open the `vscode-markdown-toolbar` folder in VS Code.
2. Press `F5` to launch an Extension Development Host.
3. Open a Markdown file in the new window. The buttons appear in the editor title bar.

To install it as a regular extension, run `npx --yes @vscode/vsce package` in this folder, then use **Extensions: Install from VSIX...** in VS Code to select the generated `.vsix` file.
