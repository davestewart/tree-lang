export class TreeEditor {
  constructor (private element: HTMLElement) {
    this.init()
  }

  private init () {
    this.element.innerHTML = 'Tree Editor Initialized'
  }
}
