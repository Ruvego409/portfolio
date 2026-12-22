'use client'

import { useState } from 'react'

import { exhibitions, type Exhibition } from '@/data/site'
import { HoverPreview } from '@/components/bookshelf/HoverPreview'
import { Reveal } from '@/components/ui/Reveal'

import styles from './Exhibitions.module.css'

/**
 * Exhibitions and poster competition participations, styled identically to the
 * Experience list. Hovering any row previews the participating poster in a
 * floating card; clicking opens the event link in a new tab.
 */
export function Exhibitions() {
  const [hovered, setHovered] = useState<Exhibition | null>(null)

  return (
    <>
      <section className={`container ${styles.section}`}>
        <Reveal>
          <h2 className={`sectionTitle ${styles.heading}`}>Exhibitions and participation</h2>
        </Reveal>

        <ul className={styles.list}>
          {exhibitions.map((entry, index) => (
            <Reveal as="li" key={entry.href} className={styles.row} delay={index * 0.06}>
              <a
                href={entry.href}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.rowLink}
                onMouseEnter={() => setHovered(entry)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className={styles.who}>
                  <h3 className={styles.title}>{entry.title}</h3>
                  <p className={styles.place}>{entry.place}</p>
                </div>

                <p className={styles.note}>
                  {entry.award ? (
                    <>
                      <span className={styles.award}>{entry.award}</span> &mdash; {entry.note}
                    </>
                  ) : (
                    entry.note
                  )}
                </p>

                <p className={styles.year}>
                  <span>{entry.year}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    &#8599;
                  </span>
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      <HoverPreview
        media={hovered?.poster ?? exhibitions[0].poster}
        label="View event"
        visible={Boolean(hovered)}
        anchor="above"
      />
    </>
  )
}
