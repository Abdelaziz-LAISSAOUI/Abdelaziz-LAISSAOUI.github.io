// ATS-safe one-page CV template: single column, real text, standard headings,
// no tables, icons, images or multi-column layout.

#let cv(body) = {
  set document(author: "Abdelaziz Laissaoui")
  set page(paper: "a4", margin: (x: 1.5cm, y: 1.2cm))
  set text(font: ("Carlito", "Liberation Sans"), size: 10pt, lang: "en", ligatures: false)
  set par(justify: false, leading: 0.5em, spacing: 0.5em)
  set list(indent: 0.3em, body-indent: 0.5em, spacing: 0.42em, marker: [•])
  show link: it => it
  body
}

#let header(name: "", title: "", contact: (), links: ()) = {
  align(center)[
    #text(size: 20pt, weight: "bold")[#name] \
    #v(-0.2em)
    #text(size: 11pt)[#title] \
    #v(-0.1em)
    #contact.join([ | ]) \
    #links.join([ | ])
  ]
  v(0.1em)
}

#let section(title) = {
  v(0.5em)
  block(below: 0.35em, width: 100%, stroke: (bottom: 0.6pt), inset: (bottom: 2pt))[
    #text(size: 11pt, weight: "bold")[#upper(title)]
  ]
}

// One entry: bold heading on the left, dates on the right, then a subtitle line.
#let entry(heading, dates, sub: none) = {
  v(0.2em)
  [*#heading* #h(1fr) #dates]
  if sub != none { linebreak(); emph(sub) }
  linebreak()
}
