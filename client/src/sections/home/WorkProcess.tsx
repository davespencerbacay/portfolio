import { Box, Stack, Typography } from "@mui/material";
import { SettingFilled } from "@ant-design/icons";

import React from "react";
import MainCard from "../../components/MainCard";
import AnimateButton from "../../components/extended/AnimateButton";
import workProcess from "../../data/work-process";

const WorkProcess: React.FC = () => {
  return (
    <MainCard
      title={{
        text: "Work Process",
        icon: (
          <AnimateButton type="rotate">
            <SettingFilled />
          </AnimateButton>
        ),
      }}
      caption="The work process explained in 7 simple steps"
    >
      <Stack spacing={1.5}>
        {workProcess.map((step) => (
          <Box
            key={step.id}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 2,
              p: 1.5,
              borderRadius: 2,
              bgcolor: "transparent",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            {/* Left numbered badge */}
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 700,
                flexShrink: 0,
                background: "linear-gradient(180deg, #1E88E5, #1565C0)",
                boxShadow: "0 2px 10px rgba(21,101,192,0.4)",
              }}
            >
              {step.id}
            </Box>

            {/* Content */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                fontWeight={700}
                gutterBottom
                sx={{ fontSize: "11px" }}
              >
                {step.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {step.description}
              </Typography>
            </Box>

            {/* Right index label */}
            <Typography
              variant="caption"
              color="text.disabled"
              sx={{ fontWeight: 600, mt: 0.5 }}
            >
              #{step.id}
            </Typography>
          </Box>
        ))}
      </Stack>
    </MainCard>
  );
};

export default WorkProcess;
