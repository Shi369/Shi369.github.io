const vscode = require("vscode");

function activeMarkdownEditor() {
  const editor = vscode.window.activeTextEditor;
  if (!editor || editor.document.languageId !== "markdown") {
    void vscode.window.showInformationMessage("请先打开一个 Markdown 文件。");
    return undefined;
  }
  return editor;
}

async function wrapSelection(editor, before, after) {
  const selection = editor.selection;
  const document = editor.document;
  const start = document.offsetAt(selection.start);
  const selectedText = document.getText(selection);

  const applied = await editor.edit((editBuilder) => {
    editBuilder.replace(selection, `${before}${selectedText}${after}`);
  });

  if (applied) {
    const cursorStart = document.positionAt(start + before.length);
    const cursorEnd = document.positionAt(start + before.length + selectedText.length);
    editor.selection = new vscode.Selection(cursorStart, cursorEnd);
  }
}

async function prefixLines(editor, prefix) {
  const document = editor.document;
  const selection = editor.selection;
  const firstLine = selection.start.line;
  let lastLine = selection.end.line;
  if (selection.end.character === 0 && lastLine > firstLine) {
    lastLine -= 1;
  }

  const range = new vscode.Range(
    new vscode.Position(firstLine, 0),
    document.lineAt(lastLine).range.end
  );
  const lines = document.getText(range).split("\n");
  const shouldRemove = lines.every((line) => line.startsWith(prefix));
  const replacement = lines
    .map((line) => shouldRemove ? line.slice(prefix.length) : `${prefix}${line}`)
    .join("\n");
  const applied = await editor.edit((editBuilder) => editBuilder.replace(range, replacement));

  if (applied) {
    const cursor = new vscode.Position(firstLine, 0);
    editor.selection = new vscode.Selection(cursor, cursor);
  }
}

async function insertLink(editor, image) {
  const selection = editor.selection;
  const selectedText = editor.document.getText(selection);
  const url = await vscode.window.showInputBox({
    prompt: image ? "输入图片地址" : "输入链接地址",
    placeHolder: "https://"
  });
  if (url === undefined) {
    return;
  }

  const label = selectedText || (image ? "图片描述" : "链接文本");
  const markdown = image ? `![${label}](${url})` : `[${label}](${url})`;
  const start = editor.document.offsetAt(selection.start);
  const applied = await editor.edit((editBuilder) => editBuilder.replace(selection, markdown));

  if (applied && !selectedText) {
    const labelStart = editor.document.positionAt(start + (image ? 2 : 1));
    const labelEnd = editor.document.positionAt(start + (image ? 2 : 1) + label.length);
    editor.selection = new vscode.Selection(labelStart, labelEnd);
  }
}

async function insertCodeBlock(editor) {
  await wrapSelection(editor, "```\n", "\n```");
}

function activate(context) {
  const commands = {
    bold: (editor) => wrapSelection(editor, "**", "**"),
    italic: (editor) => wrapSelection(editor, "*", "*"),
    strikethrough: (editor) => wrapSelection(editor, "~~", "~~"),
    inlineCode: (editor) => wrapSelection(editor, "`", "`"),
    link: (editor) => insertLink(editor, false),
    image: (editor) => insertLink(editor, true),
    heading: (editor) => prefixLines(editor, "## "),
    bulletList: (editor) => prefixLines(editor, "- "),
    quote: (editor) => prefixLines(editor, "> "),
    codeBlock: insertCodeBlock
  };

  for (const [name, action] of Object.entries(commands)) {
    context.subscriptions.push(
      vscode.commands.registerCommand(`markdownWritingToolbar.${name}`, async () => {
        const editor = activeMarkdownEditor();
        if (editor) {
          await action(editor);
        }
      })
    );
  }
}

function deactivate() {}

module.exports = { activate, deactivate };
