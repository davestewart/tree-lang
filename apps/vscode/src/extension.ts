import * as vscode from 'vscode'

export function activate (context: vscode.ExtensionContext) {
  // eslint-disable-next-line no-console
  console.log('Tree language extension is now active!')

  const disposable = vscode.commands.registerCommand('tree.hello', () => {
    vscode.window.showInformationMessage('Hello from Tree!')
  })

  context.subscriptions.push(disposable)
}

export function deactivate () { }
