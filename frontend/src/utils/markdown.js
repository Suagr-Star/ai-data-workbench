import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

marked.setOptions({
  highlight: function (code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(code, { language: lang }).value
      } catch (e) { /* fall through */ }
    }
    try {
      return hljs.highlightAuto(code).value
    } catch (e) {
      return code
    }
  },
  breaks: true,
  gfm: true
})

export function renderMarkdown(text) {
  if (!text) return ''
  return marked.parse(text)
}
