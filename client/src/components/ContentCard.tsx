import { Box, Button, Typography, Badge } from "@mui/material";
import { EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import React from "react";
import MainCard from "./MainCard";

const ContentCard: React.FC<{
  thumbnail: string;
  title: string;
  description: string;
  link: string;
  badge?: string;
}> = ({ thumbnail, title, description, link, badge }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(link);
  };

  return (
    <MainCard>
      <Box onClick={handleClick}>
        <Box
          component="img"
          src={thumbnail}
          alt={title}
          sx={{
            width: "100%",
            aspectRatio: "16/9",
            objectPosition: "middle",
            objectFit: "cover",
            borderRadius: 2,
          }}
        />

        <Box marginBlock={2}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography variant="h6" component="h3">
              {title}
            </Typography>
            {badge && (
              <Badge
                badgeContent={badge}
                color="error"
                sx={{
                  "& .MuiBadge-badge": {
                    position: "relative",
                    transform: "none",
                    fontSize: "0.7rem",
                    padding: "4px 8px",
                    borderRadius: "4px",
                  },
                }}
              />
            )}
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {description}
          </Typography>
        </Box>

        <Box marginBlock={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleClick}
            startIcon={<EyeOutlined />}
            size="small"
          >
            View Project
          </Button>
        </Box>
      </Box>
    </MainCard>
  );
};

export default ContentCard;
