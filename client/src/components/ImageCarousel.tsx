import { Box, Typography, Button, Dialog, DialogContent, DialogTitle, IconButton, Grid } from '@mui/material'
import { CloseOutlined } from '@ant-design/icons'
import React, { useState } from 'react'

import MUICarousel from 'react-material-ui-carousel'

interface CarouselItem {
  original: string
  thumbnail?: string
  title?: string
  description?: string
  alt?: string
}

interface CarouselProps {
  items: CarouselItem[]
  height?: string | number
  autoPlay?: boolean
  interval?: number
  indicators?: boolean
  navButtonsAlwaysVisible?: boolean
  animation?: 'fade' | 'slide'
  showDescription?: boolean
  borderRadius?: string | number
  maxItemsToShow?: number
}

const resolveImage = (src: string | undefined): string => {
  if (!src) return ''
  if (/^(https?:|data:|blob:)/i.test(src)) return src
  let p = src
  if (!/\.(png|jpe?g|gif|webp|svg)$/i.test(p)) p += '.png'
  p = p.replace('../../assets/', '../assets/')
  try {
    return new URL(p, import.meta.url).href
  } catch {
    return ''
  }
}

const ImageCarousel: React.FC<CarouselProps> = ({
  items,
  height = '400px',
  autoPlay = false,
  interval = 4000,
  indicators = true,
  navButtonsAlwaysVisible = true,
  animation = 'slide',
  showDescription = true,
  borderRadius = 2,
  maxItemsToShow = 3
}) => {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [imageViewerOpen, setImageViewerOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number>(0)

  const shouldShowViewMore = items.length > maxItemsToShow
  const itemsToDisplay = shouldShowViewMore ? items.slice(0, maxItemsToShow) : items

  const handleOpenDialog = () => setDialogOpen(true)
  const handleCloseDialog = () => setDialogOpen(false)

  const handleImageClick = (index: number) => {
    setSelectedImage(index)
    setImageViewerOpen(true)
  }

  const handleCloseImageViewer = () => setImageViewerOpen(false)

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev + 1) % items.length)
  }

  const handlePrevImage = () => {
    setSelectedImage((prev) => (prev - 1 + items.length) % items.length)
  }

  return (
    <Box sx={{ width: '100%', position: 'relative' }}>
      <MUICarousel
        autoPlay={autoPlay}
        interval={interval}
        indicators={indicators}
        navButtonsAlwaysVisible={navButtonsAlwaysVisible}
        animation={animation}
        height={height}
        sx={{
          borderRadius: borderRadius,
          overflow: 'hidden'
        }}
      >
        {
          itemsToDisplay.map((item, index) => (
            <Box
              key={index}
              sx={{
                position: 'relative',
                height: height,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={resolveImage(item.original)}
                alt={item.alt || item.title || `Project image ${index + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: typeof borderRadius === 'number' ? `${borderRadius * 4}px` : borderRadius
                }}
                loading="lazy"
              />
              {showDescription && (item.title || item.description) && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white',
                    p: 2
                  }}
                >
                  {item.title && (
                    <Typography variant="h6" component="h3">
                      {item.title}
                    </Typography>
                  )}
                  {item.description && (
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {item.description}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
          ))
        }
      </MUICarousel>

      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Button
          variant="outlined"
          onClick={handleOpenDialog}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            textTransform: 'none'
          }}
        >
          View All ({items.length})
        </Button>
      </Box>

      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="lg"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            maxHeight: '90vh',
            m: 2
          }
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 1
          }}
        >
          <Typography variant="h5" component="h2">
            Project Gallery ({items.length} images)
          </Typography>
          <IconButton
            onClick={handleCloseDialog}
            sx={{
              color: 'text.secondary'
            }}
          >
            <CloseOutlined />
          </IconButton>
        </DialogTitle>
        <DialogContent>

          <Grid container spacing={2} columns={12}>
            {items.map((item, index) => (
              <Grid size={{ xs: 12, sm: 4, md: 6 }} key={index}>
                <Box
                  sx={{
                    position: 'relative',
                    cursor: 'pointer',
                    borderRadius: 2,
                    overflow: 'hidden',
                    height: 200,
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)'
                    }
                  }}
                  onClick={() => handleImageClick(index)}
                >
                  <img
                    src={resolveImage(item.original)}
                    alt={item.alt || item.title || `Project image ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    loading="lazy"
                  />
                  {(item.title || item.description) && (
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                        color: 'white',
                        p: 1
                      }}
                    >
                      {item.title && (
                        <Typography variant="subtitle2" component="h3" noWrap>
                          {item.title}
                        </Typography>
                      )}
                      {item.description && (
                        <Typography
                          variant="caption"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            fontSize: '0.75rem'
                          }}
                        >
                          {item.description}
                        </Typography>
                      )}
                    </Box>
                  )}
                </Box>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>

      <Dialog
        open={imageViewerOpen}
        onClose={handleCloseImageViewer}
        maxWidth="xl"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            maxHeight: '95vh',
            bgcolor: 'rgba(0,0,0,0.9)'
          }
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 1,
            color: 'white',
            bgcolor: 'rgba(0,0,0,0.8)'
          }}
        >
          <Typography variant="h6" component="h2" color="white">
            {items[selectedImage]?.title || `Image ${selectedImage + 1} of ${items.length}`}
          </Typography>
          <IconButton
            onClick={handleCloseImageViewer}
            sx={{
              color: 'white'
            }}
          >
            <CloseOutlined />
          </IconButton>
        </DialogTitle>
        <DialogContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            p: 0,
            bgcolor: 'rgba(0,0,0,0.9)'
          }}
        >
          {items.length > 1 && (
            <IconButton
              onClick={handlePrevImage}
              sx={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.2)'
                },
                zIndex: 1
              }}
            >
              <Typography fontSize="24px">‹</Typography>
            </IconButton>
          )}

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '70vh',
              p: 2
            }}
          >
            <img
              src={resolveImage(items[selectedImage]?.original)}
              alt={items[selectedImage]?.alt || items[selectedImage]?.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
            />
          </Box>

          {items.length > 1 && (
            <IconButton
              onClick={handleNextImage}
              sx={{
                position: 'absolute',
                right: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.2)'
                },
                zIndex: 1
              }}
            >
              <Typography fontSize="24px">›</Typography>
            </IconButton>
          )}

          {items[selectedImage]?.description && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                bgcolor: 'rgba(0,0,0,0.8)',
                color: 'white',
                p: 2,
                textAlign: 'center'
              }}
            >
              <Typography variant="body2">
                {items[selectedImage]?.description}
              </Typography>
            </Box>
          )}

          <Box
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              bgcolor: 'rgba(0,0,0,0.6)',
              color: 'white',
              px: 2,
              py: 1,
              borderRadius: 1
            }}
          >
            <Typography variant="body2">
              {selectedImage + 1} / {items.length}
            </Typography>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  )
}

export default ImageCarousel