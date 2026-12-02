import { Box, Button, Paper, Typography } from "@mui/material";
import { Link, useRouter } from "@tanstack/react-router";

export default function NotFound() {
  const router = useRouter();

  return (
    <Box
      component="main"
      className="grid min-h-dvh place-items-center px-5 py-10 sm:px-8"
      sx={{
        backgroundImage: (theme) =>
          `radial-gradient(circle at 50% 35%, color-mix(in srgb, ${theme.palette.primary.main} 12%, transparent), transparent 48%)`,
      }}
    >
      <Paper
        elevation={0}
        className="w-full max-w-4xl rounded-3xl border border-solid p-7 sm:p-10 lg:p-14"
        sx={{ bgcolor: "background.paper", borderColor: "divider" }}
      >
        <Box className="grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-12">
          <Box
            aria-hidden="true"
            className="flex items-center justify-center gap-[0.04em] text-[clamp(6rem,24vw,10rem)] leading-none"
          >
            <Typography
              component="span"
              color="text.primary"
              className="text-[1em] font-semibold leading-none"
            >
              4
            </Typography>
            <span className="inline-block h-[0.7em] w-[0.52em] rounded-full border-[0.11em] border-solid border-(--mui-palette-primary-main)" />
            <Typography
              component="span"
              color="text.primary"
              className="text-[1em] font-semibold leading-none"
            >
              4
            </Typography>
          </Box>

          <Box className="flex flex-col items-start gap-6">
            <Box>
              <Typography variant="overline" className="tracking-[0.18em]" color="primary">
                KYC-FLOW · 404
              </Typography>
              <Typography
                component="h1"
                variant="h4"
                color="text.primary"
                className="mt-2 font-semibold"
              >
                Page not found
              </Typography>
              <Typography color="text.secondary" className="mt-3 max-w-md leading-relaxed">
                The page you're looking for doesn't exist or has moved. Check the address for typos,
                or head back to a familiar place.
              </Typography>
            </Box>

            <Box className="flex flex-wrap gap-3">
              <Button
                component={Link}
                to="/"
                variant="contained"
                size="large"
                disableElevation
                className="min-h-11 px-6"
              >
                Go to home
              </Button>
              <Button
                variant="outlined"
                size="large"
                color="inherit"
                className="min-h-11 px-6"
                onClick={() => router.history.back()}
              >
                Go back
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
