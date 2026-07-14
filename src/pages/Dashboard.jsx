import React, { useState, useEffect } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  Line,
} from "recharts";

// --- MOCK DATA ---
const emissionsData = [
  { month: "Jan", CO2: 4000, SO2: 240, NOx: 150 },
  { month: "Feb", CO2: 3800, SO2: 220, NOx: 140 },
  { month: "Mar", CO2: 3500, SO2: 200, NOx: 130 },
  { month: "Apr", CO2: 3200, SO2: 190, NOx: 120 },
  { month: "May", CO2: 3000, SO2: 180, NOx: 110 },
  { month: "Jun", CO2: 2800, SO2: 150, NOx: 95 },
];

const materialData = [
  { name: "Recycled", value: 65, color: "#4ade80" },
  { name: "Raw", value: 35, color: "#94a3b8" },
];

const socialMetricsData = [
  { subject: "Female/Minority Ratio", A: 45, fullMark: 100 },
  { subject: "Social Insurance", A: 98, fullMark: 100 },
  { subject: "Health Checks", A: 95, fullMark: 100 },
  { subject: "Training Participation", A: 85, fullMark: 100 },
];

const governanceData = [
  { year: "2020", patents: 5, rdRatio: 2.1 },
  { year: "2021", patents: 12, rdRatio: 3.5 },
  { year: "2022", patents: 18, rdRatio: 4.2 },
  { year: "2023", patents: 25, rdRatio: 5.8 },
  { year: "2024", patents: 32, rdRatio: 7.0 },
];

const incidentData = [
  {
    category: "Legal Violations (G)",
    count: 0,
    target: 0,
    status: "COMPLIANT",
  },
  {
    category: "Severe Occupational Accidents (S)",
    count: 0,
    target: 0,
    status: "COMPLIANT",
  },
  {
    category: "Solid Waste Volume (Tons) (E)",
    count: 420,
    target: 500,
    status: "COMPLIANT",
  },
];

// --- STYLING CHUẨN QUỐC TẾ ---
const cardStyle = {
  bgcolor: "#ffffff",
  borderRadius: 3,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)", // Bóng đổ siêu nhẹ
  border: "1px solid rgba(229, 231, 235, 0.8)", // Viền xám mảnh
  height: "100%", // Ép đồng bộ chiều cao
  display: "flex",
  flexDirection: "column",
};

function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box sx={{ width: "100%", p: 4 }}>
        <LinearProgress
          sx={{
            borderRadius: 2,
            bgcolor: "#e5e7eb",
            "& .MuiLinearProgress-bar": { bgcolor: "#4ade80" },
          }}
        />
      </Box>
    );
  }

  return (
    // Bắt buộc width 100% để chống co cụm
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        bgcolor: "#f9fafb",
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: "#111827",
            letterSpacing: "-0.02em",
          }}
        >
          Detailed ESG Metrics
        </Typography>
        <Typography variant="body1" sx={{ color: "#6b7280" }}>
          Visual monitoring of Environmental (E), Social (S), and Governance (G)
          indicators.
        </Typography>
      </Box>

      {/* KPI Cards Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={cardStyle}>
            <CardContent
              sx={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#6b7280",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  mb: 1,
                  display: "block",
                }}
              >
                SOCIAL & CHARITABLE
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 1,
                }}
              >
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: "#111827" }}
                >
                  $1.2M
                </Typography>
                <Chip
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  label="+15%"
                  size="small"
                  sx={{
                    bgcolor: "#dcfce7",
                    color: "#15803d",
                    fontWeight: 700,
                    borderRadius: 1.5,
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={cardStyle}>
            <CardContent
              sx={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#6b7280",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  mb: 1,
                  display: "block",
                }}
              >
                SUPPLY CHAIN (G)
              </Typography>
              <Box
                sx={{ display: "flex", alignItems: "baseline", gap: 1, mt: 1 }}
              >
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: "#111827" }}
                >
                  142
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#6b7280", fontWeight: 500 }}
                >
                  partners
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={cardStyle}>
            <CardContent
              sx={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#6b7280",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  mb: 1,
                  display: "block",
                }}
              >
                AVG TRAINING HOURS
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 800, color: "#111827" }}
                  >
                    45h
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#6b7280", fontWeight: 500 }}
                  >
                    Target: 50h
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(45 / 50) * 100}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    bgcolor: "#f3f4f6",
                    "& .MuiLinearProgress-bar": { bgcolor: "#3b82f6" },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={cardStyle}>
            <CardContent
              sx={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#6b7280",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  mb: 1,
                  display: "block",
                }}
              >
                SHAREHOLDER ATTENDANCE
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: "#10b981" }}
                >
                  92.5%
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#6b7280",
                    mt: 0.5,
                    display: "block",
                    fontWeight: 500,
                  }}
                >
                  Exceeds 90% expectation
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Row 1 Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Card sx={cardStyle}>
            <CardContent sx={{ p: 3, flexGrow: 1 }}>
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#111827" }}
                >
                  Industrial Emissions (E)
                </Typography>
                <Typography variant="body2" sx={{ color: "#6b7280" }}>
                  CO₂, SO₂, NOx emissions over time (Tons)
                </Typography>
              </Box>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={emissionsData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: "#f3f4f6" }}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ paddingTop: "20px" }}
                  />
                  <Bar
                    dataKey="CO2"
                    fill="#ef4444"
                    name="CO₂"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="SO2"
                    fill="#f59e0b"
                    name="SO₂"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="NOx"
                    fill="#3b82f6"
                    name="NOx"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={cardStyle}>
            <CardContent
              sx={{
                p: 3,
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#111827" }}
                >
                  Recycled Material (E)
                </Typography>
                <Typography variant="body2" sx={{ color: "#6b7280" }}>
                  Recycled vs. raw materials
                </Typography>
              </Box>
              <Box sx={{ flexGrow: 1, minHeight: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={materialData}
                      cx="50%"
                      cy="50%"
                      innerRadius="60%"
                      outerRadius="80%"
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {materialData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Legend iconType="circle" verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Row 2 Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent sx={{ p: 3, flexGrow: 1 }}>
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#111827" }}
                >
                  Coverage & Diversity (S)
                </Typography>
                <Typography variant="body2" sx={{ color: "#6b7280" }}>
                  Key social indicators performance (%)
                </Typography>
              </Box>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="70%"
                  data={socialMetricsData}
                >
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#4b5563", fontSize: 12, fontWeight: 500 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="Company"
                    dataKey="A"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="#8b5cf6"
                    fillOpacity={0.5}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent sx={{ p: 3, flexGrow: 1 }}>
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#111827" }}
                >
                  Innovation & Governance (G)
                </Typography>
                <Typography variant="body2" sx={{ color: "#6b7280" }}>
                  Patents granted and R&D ratio (%)
                </Typography>
              </Box>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart
                  data={governanceData}
                  margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="year"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    yAxisId="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: "#f3f4f6" }}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ paddingTop: "20px" }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="patents"
                    barSize={32}
                    fill="#10b981"
                    name="Patents"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="rdRatio"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                    name="R&D Ratio (%)"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Incident Table */}
      <Card sx={{ ...cardStyle, mb: 4, height: "auto" }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#111827" }}>
              Risk Control & Compliance
            </Typography>
            <Typography variant="body2" sx={{ color: "#6b7280" }}>
              Tracking legal violations, occupational safety, and waste metrics.
            </Typography>
          </Box>
          <TableContainer sx={{ borderRadius: 2, border: "1px solid #f3f4f6" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f9fafb" }}>
                  <TableCell sx={{ fontWeight: 600, color: "#4b5563" }}>
                    METRIC
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: 600, color: "#4b5563" }}
                  >
                    ACTUAL COUNT
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: 600, color: "#4b5563" }}
                  >
                    TARGET / LIMIT
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 600, color: "#4b5563" }}
                  >
                    STATUS
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {incidentData.map((row) => (
                  <TableRow
                    key={row.category}
                    hover
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell sx={{ fontWeight: 500, color: "#111827" }}>
                      {row.category}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontWeight: 700, color: "#111827" }}
                    >
                      {row.count}
                    </TableCell>
                    <TableCell align="center" sx={{ color: "#6b7280" }}>
                      {row.target}
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        label={row.status}
                        size="small"
                        sx={{
                          bgcolor:
                            row.count <= row.target ? "#dcfce7" : "#fee2e2",
                          color:
                            row.count <= row.target ? "#15803d" : "#b91c1c",
                          fontWeight: 700,
                          borderRadius: 1.5,
                          px: 1,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Dashboard;
