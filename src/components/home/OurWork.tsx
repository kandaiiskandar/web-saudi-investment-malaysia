import type React from 'react'
import { contentStatusAttr } from '../../config/types'
import { ourWork } from '../../data/homepage'

/** Four functions in the reference site's statistics-strip layout (brief §1.2 replaces the group's numbers). */
export function OurWork() {
  const w = ourWork.value
  return (
    <section className="work" id="our-work" aria-labelledby="work-title" {...contentStatusAttr(ourWork.approval)}>
      <h2 id="work-title" className="eyebrow eyebrow--center work__heading">
        {w.heading}
      </h2>
      <ol className="work__grid">
        {w.items.map((item, i) => (
          <li key={item.id} className="work__cell" data-reveal style={{ '--reveal-delay': i } as React.CSSProperties}>
            <span className="work__num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="work__title">{item.title}</h3>
            <p className="work__text">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
