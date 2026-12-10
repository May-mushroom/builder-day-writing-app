import { Extension, textInputRule } from '@tiptap/react'

export const Arrows = Extension.create({
  name: 'arrows',

  addInputRules() {
    return [
      textInputRule({ find: /->$/, replace: '→' }),
      textInputRule({ find: /=>$/, replace: '⇒' }),
    ]
  },
})
