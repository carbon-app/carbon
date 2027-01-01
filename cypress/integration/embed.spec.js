/* global cy */
const narrowCode = [
  'import UIKit',
  '',
  'public extension UIScrollView {',
  '    convenience init(stackView: UIStackView) {',
  '        stackView.translatesAutoresizingMaskIntoConstraints = false',
  '        addSubview(stackView)',
  '    }',
  '}',
].join('\n')

describe('Embed', () => {
  it('Should render the Carbon editor but no toolbar', () => {
    cy.visit('/embed')

    cy.get('.export-container').should('be.visible')
    cy.get('.export-menu-container').should('not.exist')
  })

  it('Should fit the embed inside a narrow viewport without horizontal clipping', () => {
    cy.viewport(360, 780)
    cy.visit(`/embed?t=one-dark&l=swift&width=680&wa=false&code=${encodeURIComponent(narrowCode)}`)

    cy.get('.export-container').should('be.visible')

    // The Carbon container must stay inside the viewport, otherwise the
    // overflow-hidden embed clips the code on the right with no way to scroll.
    cy.window().then(win => {
      cy.get('.container').then($container => {
        const rect = $container[0].getBoundingClientRect()
        expect(rect.left).to.be.at.least(0)
        expect(rect.right).to.be.at.most(win.innerWidth)
      })
    })
  })

  it('Should serve a responsive oEmbed iframe', () => {
    const embedUrl = encodeURIComponent(
      'https://carbon.now.sh/?t=one-dark&code=const%20x%20%3D%201'
    )
    cy.request(`/api/oembed?url=${embedUrl}&maxwidth=360`).then(res => {
      expect(res.status).to.eq(200)
      expect(res.body.width).to.eq(360)
      expect(res.body.html).to.include('width:360px')
      expect(res.body.html).to.include('max-width:100%')
    })
  })
})
