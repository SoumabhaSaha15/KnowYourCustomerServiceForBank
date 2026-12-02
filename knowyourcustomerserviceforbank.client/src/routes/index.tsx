import { Box, Button, Chip, Container, Paper, Stack, Link, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  const navigate = Route.useNavigate();

  const highlights = [
    {
      title: "Fast onboarding",
      text: "Guide customers through each verification step with a calm, clear experience.",
    },
    {
      title: "Risk-ready insights",
      text: "Assess profiles instantly and surface high-risk signals before approvals are finalized.",
    },
    {
      title: "Audit-friendly workflow",
      text: "Keep every action traceable with compliance logs and approval history in one place.",
    },
  ];

  const progressItems = [
    { label: "Customer profile setup", value: "Completed" },
    { label: "Document verification", value: "In review" },
    { label: "Risk assessment", value: "Ready" },
  ];

  return (
    <Box
      className="min-h-dvh"
      sx={{
        backgroundColor: "background.default",
        color: "text.primary",
        backgroundImage: (theme) =>
          `radial-gradient(circle at top left, color-mix(in srgb, ${theme.palette.primary.main} 20%, transparent), transparent 35%),linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 45%, ${theme.palette.background.default} 100%)`,
      }}
    >
      <Box
        component="header"
        className="border-b border-solid"
        sx={{ borderColor: "divider", bgcolor: "background.default" }}
      >
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 3 }}
            className="items-start justify-between px-5 py-5 sm:items-center sm:px-8"
          >
            <Stack direction="row" spacing={2} className="items-center">
              <Box
                className="flex size-11 items-center justify-center rounded-2xl border border-solid"
                sx={{
                  bgcolor: "primary.main",
                  borderColor: "primary.light",
                }}
              >
                <Box component="img" src="/favicon.svg" alt="" className="size-10 object-contain" />
              </Box>
              <Box>
                <Typography variant="h6" className="tracking-wide" sx={{ color: "text.primary" }}>
                  KYC-Flow
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Banking onboarding platform
                </Typography>
              </Box>
            </Stack>

            <Box component="nav" aria-label="On this page">
              <Stack direction="row" spacing={{ xs: 1, sm: 2 }} className="flex-wrap text-sm">
                {["features", "workflow", "contact"].map((section) => (
                  <Link
                    key={section}
                    href={`#${section}`}
                    className="inline-flex min-h-10 items-center rounded-full px-3 capitalize transition-colors"
                    sx={{
                      color: "text.secondary",
                      "&:hover": { color: "text.primary", bgcolor: "action.hover" },
                    }}
                  >
                    {section}
                  </Link>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Container>
      </Box>

      <Container component="main" maxWidth="xl" className="pb-16 pt-8 sm:pb-20 sm:pt-12">
        <Paper
          elevation={0}
          className="grid items-center gap-10 rounded-3xl border border-solid p-6 sm:p-9 xl:grid-cols-[1.1fr_0.9fr] xl:p-12"
          sx={{
            bgcolor: "background.paper",
            borderColor: "divider",
          }}
        >
          {/* Hero copy */}
          <Box className="max-w-2xl">
            <Chip
              label="Digital customer onboarding made simple"
              variant="outlined"
              color="primary"
              size="small"
            />
            <Typography
              variant="h2"
              component="h1"
              className="mt-6 font-semibold tracking-tight"
              sx={{
                color: "text.primary",
                fontSize: { xs: "2.25rem", sm: "3rem", lg: "3.75rem" },
                lineHeight: 1.12,
              }}
            >
              Modern KYC workflows for faster, safer account approvals.
            </Typography>
            <Typography
              variant="body1"
              className="mt-5 text-lg leading-8"
              sx={{ color: "text.secondary" }}
            >
              KYC-Flow brings registration, identity verification, risk scoring, and audit tracking
              into one elegant experience for banks and compliance teams.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} className="mt-8">
              <Button
                variant="contained"
                color="primary"
                className="px-5 py-3 text-sm font-semibold normal-case"
                onClick={() => {
                  void navigate({ to: "/login" });
                }}
              >
                Start
              </Button>
              <Button
                component="a"
                href="#features"
                variant="outlined"
                color="inherit"
                sx={{ backgroundColor: "secondary.main", color: "secondary.contrastText" }}
                className="px-5 py-3 text-sm font-semibold normal-case"
              >
                Explore features
              </Button>
            </Stack>
          </Box>

          {/* Progress card */}
          <Paper
            elevation={8}
            className="rounded-2xl border border-solid p-5 sm:p-6"
            sx={{
              bgcolor: "background.default",
              borderColor: "divider",
            }}
          >
            <Stack direction="row" className="items-center justify-between">
              <Box>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Today's progress
                </Typography>
                <Typography
                  variant="h3"
                  className="text-3xl font-semibold"
                  sx={{ color: "text.primary" }}
                >
                  82%
                </Typography>
              </Box>
              <Chip label="On track" color="success" variant="outlined" size="small" />
            </Stack>

            <Stack spacing={2} className="mt-6">
              {progressItems.map((item) => (
                <Box
                  key={item.label}
                  className="p-4 border rounded-lg"
                  sx={{
                    backgroundColor: "action.hover",
                    borderColor: "divider",
                  }}
                >
                  <Stack direction="row" className="items-center justify-between">
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {item.label}
                    </Typography>
                    <Typography
                      variant="body2"
                      className="font-medium"
                      sx={{ color: "text.primary" }}
                    >
                      {item.value}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Paper>

        {/* ── Feature cards ── */}
        <Box
          id="features"
          component="section"
          aria-label="Platform features"
          className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3"
        >
          {highlights.map((item) => (
            <Paper
              key={item.title}
              elevation={0}
              className="rounded-2xl border border-solid p-6"
              sx={{
                bgcolor: "background.paper",
                borderColor: "divider",
              }}
            >
              <Typography component="h2" variant="h6" sx={{ color: "text.primary" }}>
                {item.title}
              </Typography>
              <Typography
                variant="body2"
                className="mt-3 leading-7"
                sx={{ color: "text.secondary" }}
              >
                {item.text}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* ── Workflow section ── */}
        <Paper
          id="workflow"
          component="section"
          aria-labelledby="workflow-title"
          elevation={0}
          className="mt-12 rounded-3xl border border-solid p-6 sm:mt-16 sm:p-8 lg:p-10"
          sx={{
            bgcolor: "background.paper",
            borderWidth: 1,
            borderColor: "divider",
          }}
        >
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={3}
            className="justify-between"
            sx={{ alignItems: { xs: "flex-start", lg: "flex-end" } }}
          >
            <Box className="max-w-2xl">
              <Typography
                variant="overline"
                className="tracking-widest"
                sx={{ color: "primary.main" }}
              >
                Workflow
              </Typography>
              <Typography
                id="workflow-title"
                component="h2"
                variant="h4"
                className="mt-3"
                sx={{ color: "text.primary" }}
              >
                Built for compliance teams and digital banking teams alike.
              </Typography>
              <Typography
                variant="body1"
                className="mt-4 leading-8"
                sx={{ color: "text.secondary" }}
              >
                Collaborate across onboarding, verification, and approval stages without losing
                context or control.
              </Typography>
            </Box>
            <Chip
              label="Secure • Scalable • Compliant"
              color="success"
              variant="outlined"
              size="small"
            />
          </Stack>

          <Box component="ol" className="mt-8 grid list-none gap-4 p-0 md:grid-cols-3">
            {[
              "Register customer profile",
              "Upload and verify documents",
              "Approve or reject with audit trail",
            ].map((step) => (
              <Box
                component="li"
                key={step}
                className="rounded-2xl border border-solid p-4 text-sm"
                sx={{
                  backgroundColor: "action.hover",
                  borderColor: "divider",
                  color: "text.secondary",
                }}
              >
                {step}
              </Box>
            ))}
          </Box>
        </Paper>
      </Container>

      <Box
        component="footer"
        id="contact"
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.default",
        }}
      >
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: "column", md: "row" }}
            className="gap-4 px-6 py-8 text-sm lg:px-8"
            sx={{
              color: "text.secondary",
              alignItems: { md: "center" },
              justifyContent: { md: "space-between" },
            }}
          >
            <Typography variant="body2">
              © 2026 KYC-Flow. Designed for modern financial onboarding.
            </Typography>
            <Box
              component="a"
              href="mailto:hello@kycflow.example"
              className="font-medium no-underline transition-colors"
              sx={{
                color: "primary.main",
                "&:hover": { color: "primary.contrastText" },
              }}
            >
              hello@kycflow.example
            </Box>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
