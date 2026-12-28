import { toMarkdown } from 'mdast-util-to-markdown'

// Serialize the enabled Tiptap nodes through a Markdown writer so punctuation,
// nested lists and code fences are escaped consistently.
function convert({type,attrs={},content=[],text,marks=[]}) {
  const children = content.map(convert)
  switch (type) {
    case 'doc': return {type:'root',children}
    case 'paragraph':
    case 'blockquote':
    case 'listItem': return {type,children}
    case 'heading': return {type,depth:attrs.level,children}
    case 'bulletList': return {type:'list',ordered:false,spread:false,children}
    case 'orderedList': return {type:'list',ordered:true,start:attrs.start,spread:false,children}
    case 'horizontalRule': return {type:'thematicBreak'}
    case 'hardBreak': return {type:'break'}
    case 'codeBlock': return {type:'code',lang:attrs.language,value:content.map(c=>c.text).join('')}
    case 'text': {
      let node = {type:'text',value:text}
      for (const mark of marks.toReversed()) {
        if (mark.type==='bold') node = {type:'strong',children:[node]}
        else if (mark.type==='italic') node = {type:'emphasis',children:[node]}
        else if (mark.type==='code') node = {type:'inlineCode',value:text}
        else if (mark.type==='link') node = {type:'link',url:mark.attrs.href,title:mark.attrs.title,children:[node]}
        else throw Error('Unsupported formatting')
      }
      return node
    }
    default: throw Error('Unsupported content')
  }
}
export const serialize = doc=>toMarkdown(convert(doc),{bullet:'-',listItemIndent:'one'}).trim()
