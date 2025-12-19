import { Container, Grid } from '@mui/material'

import React from 'react'
import TitleTag from '../components/TitleTag'
import ContentCard from '../components/ContentCard'
import projects from '../data/projects.json'

const stripMarkdown = (md: string): string => {
  // Remove HTML tags
  let text = md.replace(/<[^>]+>/g, '')
  // Remove Markdown headings, emphasis, code, links, lists
  text = text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*|__/g, '')
    .replace(/\*|_/g, '')
    .replace(/`{1,3}[^`]*`{1,3}/g, '')
    .replace(/!\[[^\]]*\]\([^\)]*\)/g, '')
    .replace(/\[[^\]]*\]\([^\)]*\)/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
  return text.trim()
}

const Projects: React.FC = () => {
  const resolveImage = (src: string | undefined): string => {
    if (!src) return ''
    if (/^(https?:|data:|blob:)/i.test(src)) return src
    let p = src
    if (!/\.(png|jpe?g|gif|webp|svg)$/i.test(p)) p += '.png'
    // JSON paths are relative to data folder; adjust for this file location (pages/)
    p = p.replace('../../assets/', '../assets/')
    try {
      return new URL(p, import.meta.url).href
    } catch {
      return ''
    }
  }
  return (
    <Container>
      <TitleTag
        variant='center'
        title='Projects'
        description='Showcase of my recent work and creations'
      />

      <Grid container spacing={2} columns={12}>
        {projects.map((proj, index) => {
          const rawThumb = proj.images?.[0]?.thumbnail || proj.images?.[0]?.original || ''
          const thumb = resolveImage(rawThumb)
          const preview = stripMarkdown(proj.description)
          return (
            <Grid key={proj.title} size={{ sm: 12, md: 4 }}>
              <ContentCard
                title={proj.title}
                description={preview}
                link={`/projects/${index + 1}`}
                thumbnail={thumb}
              />
            </Grid>
          )
        })}
      </Grid>
    </Container>
  )
}

export default Projects