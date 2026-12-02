import { Box, CircularProgress, Paper, Typography } from "@mui/material";

export default function Pending() {
  return (
    <Box
      component="main"
      className="grid min-h-dvh place-items-center px-6 py-12"
      sx={{
        backgroundImage: (theme) =>
          `radial-gradient(circle at 50% 30%, color-mix(in srgb, ${theme.palette.primary.main} 12%, transparent), transparent 42%)`,
      }}
    >
      <Paper
        component="section"
        elevation={0}
        className="flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-solid px-8 py-12 text-center sm:px-12"
        sx={{ bgcolor: "background.paper", borderColor: "divider" }}
      >
        <Box component="img" src="/favicon.svg" alt="" className="size-12 rounded-2xl" />

        <Box className="relative size-14">
          <CircularProgress
            variant="determinate"
            value={100}
            size={56}
            thickness={3}
            color="inherit"
            className="absolute inset-0"
            aria-hidden="true"
          />
          <CircularProgress
            size={56}
            thickness={3}
            color="primary"
            className="absolute inset-0"
            aria-label="Loading"
          />
        </Box>

        <Box>
          <Typography component="h1" variant="h5" className="font-semibold" color="text.primary">
            Preparing your workspace
          </Typography>
          <Typography color="text.secondary" className="mt-2 leading-relaxed">
            Just a moment while we get things ready.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
