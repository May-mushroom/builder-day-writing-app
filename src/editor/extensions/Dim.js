import { Mark } from '@tiptap/react'

export const Dim = Mark.create({
  name: 'dim',

  parseHTML() {
    return [{ tag: 'span.dim' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', { ...HTMLAttributes, class: 'dim' }, 0]
  },

  addCommands() {
    return {
      toggleDim:
        () =>
        ({ commands }) =>
          commands.toggleMark(this.name),
    }
  },
})
