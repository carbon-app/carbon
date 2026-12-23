/* global cy */
import { editorVisible } from '../support'

describe('Syntax highlighting', () => {
  it('Should highlight Solidity triple slash comments like double slash comments', () => {
    const comments = ['/// @dev Throws "Operator * not" 256', '// @dev Throws "Operator * not" 256']
    const code = [...comments, 'uint256 x = 1;'].join('\n')

    cy.visit(`/?l=solidity&code=${encodeURIComponent(code)}`)
    editorVisible()

    cy.get('.CodeMirror-line .cm-comment').should($comments => {
      expect($comments.toArray().map(el => el.textContent)).to.deep.equal(comments)
    })
    cy.contains('.CodeMirror-line .cm-keyword', 'uint256')
  })
})
