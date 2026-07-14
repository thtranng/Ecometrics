import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Rating,
} from "@mui/material";
import {
  Verified,
  Warning,
  CheckCircle,
  Error as ErrorIcon,
  Security,
  GppGood,
  School,
  Assignment,
} from "@mui/icons-material";

const regulations = [
  {
    id: 1,
    name: "Verde-24 Regulatory Standards",
    status: "compliant",
    score: 98,
    lastAudit: "2023-09-15",
    nextAudit: "2023-12-15",
  },
  {
    id: 2,
    name: "SFDR Article 8",
    status: "compliant",
    score: 96,
    lastAudit: "2023-09-10",
    nextAudit: "2023-12-10",
  },
  {
    id: 3,
    name: "EU Taxonomy",
    status: "partial",
    score: 78,
    lastAudit: "2023-08-20",
    nextAudit: "2023-11-20",
  },
  {
    id: 4,
    name: "GRI Standards",
    status: "compliant",
    score: 94,
    lastAudit: "2023-09-01",
    nextAudit: "2023-12-01",
  },
  {
    id: 5,
    name: "TCFD Recommendations",
    status: "in-progress",
    score: 65,
    lastAudit: "2023-08-15",
    nextAudit: "2023-11-15",
  },
];

const auditSteps = [
  "Data Collection",
  "Validation",
  "Analysis",
  "Reporting",
  "Review",
];

function Compliance() {
  const [activeStep] = useState(3);

  const getStatusIcon = (status) => {
    switch (status) {
      case "compliant":
        return <CheckCircle sx={{ color: "#16a34a" }} />;
      case "partial":
        return <Warning sx={{ color: "#eab308" }} />;
      case "in-progress":
        return <School sx={{ color: "#3b82f6" }} />;
      default:
        return <ErrorIcon sx={{ color: "#dc2626" }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "compliant":
        return "#dcfce7";
      case "partial":
        return "#fefce8";
      case "in-progress":
        return "#dbeafe";
      default:
        return "#fee2e2";
    }
  };

  const overallCompliance =
    regulations.reduce((sum, reg) => sum + reg.score, 0) / regulations.length;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, mb: 1, color: "#1f2937" }}
        >
          Compliance & Regulatory Status
        </Typography>
        <Typography variant="body2" sx={{ color: "#6b7280" }}>
          Monitor your organization's adherence to environmental regulations and
          standards.
        </Typography>
      </Box>

      {/* Overall Compliance Card */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Card
            sx={{
              borderRadius: 3,
              bgcolor: "#f0fdf4",
              border: "1px solid #dcfce7",
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <GppGood sx={{ fontSize: 32, color: "#16a34a" }} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "#166534" }}
                  >
                    Overall Compliance Score
                  </Typography>
                </Box>
                <Chip
                  icon={<Verified />}
                  label="HIGH COMPLIANCE"
                  sx={{ bgcolor: "#dcfce7", color: "#16a34a" }}
                />
              </Box>
              <Typography
                variant="h1"
                sx={{ fontWeight: 700, color: "#16a34a", mb: 2 }}
              >
                {Math.floor(overallCompliance)}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={overallCompliance}
                sx={{ height: 10, borderRadius: 5, bgcolor: "#e5e7eb" }}
                color="success"
              />
              <Typography variant="body2" sx={{ color: "#166534", mt: 2 }}>
                Passing{" "}
                {regulations.filter((r) => r.status === "compliant").length}/
                {regulations.length} regulations
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 3,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <Security sx={{ fontSize: 48, color: "#4ade80", mb: 1 }} />
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                Audit Ready
              </Typography>
              <Typography variant="body2" sx={{ color: "#6b7280" }}>
                Next scheduled audit: Dec 15, 2023
              </Typography>
              <Button variant="outlined" sx={{ mt: 2, textTransform: "none" }}>
                Run Self-Assessment
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Audit Progress */}
      <Card sx={{ borderRadius: 3, mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Current Audit Progress - Q3 2023
          </Typography>
          <Stepper activeStep={activeStep} alternativeLabel>
            {auditSteps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          <Alert severity="success" sx={{ mt: 3 }}>
            Audit is on track for completion by September 30, 2023
          </Alert>
        </CardContent>
      </Card>

      {/* Regulations Table */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Regulatory Compliance Matrix
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f9fafb" }}>
                  <TableCell sx={{ fontWeight: 600 }}>
                    Regulation/Framework
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>
                    Status
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>
                    Compliance Score
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>
                    Last Audit
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>
                    Next Audit
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600 }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {regulations.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        {getStatusIcon(reg.status)}
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {reg.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={reg.status.toUpperCase()}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(reg.status),
                          color:
                            reg.status === "compliant"
                              ? "#16a34a"
                              : reg.status === "partial"
                                ? "#854d0e"
                                : "#2563eb",
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {reg.score}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={reg.score}
                          sx={{ width: 80, height: 6, borderRadius: 3 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">{reg.lastAudit}</TableCell>
                    <TableCell align="center">{reg.nextAudit}</TableCell>
                    <TableCell align="center">
                      <Button size="small" sx={{ textTransform: "none" }}>
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card sx={{ borderRadius: 3, mt: 4, bgcolor: "#fefce8" }}>
        <CardContent>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: 2, color: "#854d0e" }}
          >
            Compliance Recommendations
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <Assignment sx={{ color: "#eab308" }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Improve Data Transparency
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#6b7280" }}>
                    Current score is below sector benchmark
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <School sx={{ color: "#eab308" }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Complete TCFD Training
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#6b7280" }}>
                    3 team members pending certification
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <Verified sx={{ color: "#eab308" }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Schedule EU Taxonomy Review
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#6b7280" }}>
                    Partial compliance requires immediate action
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Compliance;
