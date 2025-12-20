import { Container, Box } from '@mui/material'
import { BookOutlined, BranchesOutlined } from '@ant-design/icons'
import { useParams } from 'react-router-dom'
import { convertToWordDate } from '../components/ConvertDate'

import React from 'react'
import ImageCarousel from '../components/ImageCarousel'
import projects from '../data/projects.json'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import Chip from '../components/Chip'
import TitleTag from '../components/TitleTag'
import MainCard from '../components/MainCard'

const ProjectDetails: React.FC = () => {
  const { id } = useParams()
  const idx = Math.max(0, Math.min((Number(id) || 1) - 1, projects.length - 1))
  const project = projects[idx]
  const images = project?.images ?? []
  const descriptionMd = project?.description ?? ''
  const badge = (project as { badge?: string }).badge
  return (
    <Container>
      <TitleTag
        title={project?.title || 'Project'}
        description={'Project timeline: ' + (convertToWordDate({ inputDate: project?.startDate })) + ' → ' + (convertToWordDate({ inputDate: project?.endDate }))}
        badge={badge}
      />

      <MainCard sx={{ mb: 2 }}>
        <ImageCarousel
          items={images}
          height={500}
          autoPlay={true}
          interval={5000}
          indicators={true}
          navButtonsAlwaysVisible={true}
          animation="slide"
          showDescription={true}
          borderRadius={2}
        />
      </MainCard>

      <MainCard
        sx={{ mb: 2 }}
        title={{
          text: 'Full Description',
          icon: <BookOutlined />
        }}
      >
        <Box sx={{
          '& h1, & h2, & h3': { mt: 2, mb: 1 },
          '& p': { mb: 1.5 },
          '& ul': { pl: 3, mb: 2 },
          '& a': { color: 'primary.main', textDecoration: 'none' }
        }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
            {descriptionMd}
          </ReactMarkdown>
        </Box>
      </MainCard>

      <MainCard
        title={{
          text: 'Tech Stack',
          icon: <BranchesOutlined />
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {(project?.techStack || ["MongoDB", "Express", "React", "Node.js"]).map((tech: string) => (
            <Chip key={tech} text={tech} />
          ))}
        </Box>
      </MainCard>
    </Container>
  )
}

export default ProjectDetails