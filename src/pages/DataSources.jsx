import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Chip,
  Button,
  LinearProgress,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import {
  Storage,
  Api,
  CloudUpload,
  Wifi,
  CheckCircle,
  Error,
  Refresh,
  Settings,
  Search,
  Add,
  Link as LinkIcon,
  Warning,
  Sync,
  WaterDrop,
  Factory,
  Delete,
  Edit,
  MoreVert,
  ElectricBolt,
} from "@mui/icons-material";

const sources = [
  {
    id: 1,
    name: "SAP/Oracle ERP",
    type: "CONNECTED",
    status: "healthy",
    lastSync: "2h ago",
    category: "ERP System",
    dataQuality: 98,
    icon: <Storage sx={{ fontSize: 24, color: "#4ade80" }} />,
    description:
      "Direct API integration for supply chain and procurement data.",
  },
  {
    id: 2,
    name: "Utility APIs",
    type: "ACTION REQUIRED",
    status: "warning",
    lastSync: "Fix Credentials",
    category: "Energy",
    dataQuality: 67,
    icon: <ElectricBolt sx={{ fontSize: 24, color: "#fbbf24" }} />,
    description: "Smart grid connections for real-time Scope 2 tracking.",
  },
  {
    id: 3,
    name: "CSV/Excel Upload",
    type: "MANUAL",
    status: "pending",
    lastSync: "Mar 15",
    category: "Legacy Data",
    dataQuality: 85,
    icon: <CloudUpload sx={{ fontSize: 24, color: "#60a5fa" }} />,
    description: "Import legacy data or specialized departmental reports.",
  },
  {
    id: 4,
    name: "IoT Sensors",
    type: "CONNECTED",
    status: "live",
    lastSync: "Live Feed",
    category: "Facility Monitoring",
    dataQuality: 99,
    icon: <Wifi sx={{ fontSize: 24, color: "#4ade80" }} />,
    description: "Direct facility monitoring for methane and waste output.",
  },
  {
    id: 5,
    name: "Carbon Accounting API",
    type: "AVAILABLE",
    status: "disconnected",
    lastSync: "Not connected",
    category: "Emissions",
    dataQuality: 0,
    icon: <Factory sx={{ fontSize: 24, color: "#9ca3af" }} />,
    description: "Real-time carbon emissions tracking and reporting.",
  },
  {
    id: 6,
    name: "Water Management System",
    type: "AVAILABLE",
    status: "disconnected",
    lastSync: "Not connected",
    category: "Resources",
    dataQuality: 0,
    icon: <WaterDrop sx={{ fontSize: 24, color: "#9ca3af" }} />,
    description: "Water consumption and treatment data.",
  },
];

function DataSources() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("ALL");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedSource, setSelectedSource] = useState(null);
  const [autoSync, setAutoSync] = useState(true);

  const getStatusColor = (status) => {
    switch (status) {
      case "healthy":
        return {
          bg: "#dcfce7",
          color: "#16a34a",
          icon: <CheckCircle sx={{ fontSize: 14 }} />,
        };
      case "warning":
        return {
          bg: "#fed7aa",
          color: "#ea580c",
          icon: <Warning sx={{ fontSize: 14 }} />,
        };
      case "pending":
        return {
          bg: "#dbeafe",
          color: "#2563eb",
          icon: <Sync sx={{ fontSize: 14 }} />,
        };
      case "live":
        return {
          bg: "#dcfce7",
          color: "#16a34a",
          icon: <Wifi sx={{ fontSize: 14 }} />,
        };
      case "disconnected":
        return {
          bg: "#fee2e2",
          color: "#dc2626",
          icon: <Error sx={{ fontSize: 14 }} />,
        };
      default:
        return { bg: "#e5e7eb", color: "#374151", icon: null };
    }
  };

  const getDataQualityColor = (quality) => {
    if (quality >= 90) return "#16a34a";
    if (quality >= 70) return "#fbbf24";
    return "#dc2626";
  };

  const filteredSources = sources.filter((source) => {
    const matchesSearch = source.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "ALL" || source.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleConnect = (source) => {
    setSelectedSource(source);
    setOpenDialog(true);
  };

  const handleSync = (sourceId) => {
    alert(`Syncing data source ${sourceId}...`);
  };

  const handleConfigure = (sourceId) => {
    alert(`Configuring data source ${sourceId}...`);
  };

  const stats = {
    total: sources.length,
    connected: sources.filter((s) => s.type === "CONNECTED").length,
    actionRequired: sources.filter((s) => s.type === "ACTION REQUIRED").length,
    avgDataQuality: Math.floor(
      sources.reduce((sum, s) => sum + s.dataQuality, 0) / sources.length,
    ),
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, mb: 1, color: "#1f2937" }}
        >
          Data Sources
        </Typography>
        <Typography variant="body2" sx={{ color: "#6b7280" }}>
          Manage and monitor all your data integrations
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              borderRadius: 2,
              bgcolor: "#fff",
              border: "1px solid #e5e7eb",
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                Total Sources
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 700, color: "#1f2937" }}
              >
                {stats.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              borderRadius: 2,
              bgcolor: "#fff",
              border: "1px solid #e5e7eb",
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                Connected
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 700, color: "#4ade80" }}
              >
                {stats.connected}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              borderRadius: 2,
              bgcolor: "#fff",
              border: "1px solid #e5e7eb",
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                Action Required
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 700, color: "#eab308" }}
              >
                {stats.actionRequired}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              borderRadius: 2,
              bgcolor: "#f0fdf4",
              border: "1px solid #dcfce7",
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ color: "#166534", mb: 1 }}>
                Avg Data Quality
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: 700, color: "#16a34a" }}
              >
                {stats.avgDataQuality}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <TextField
          placeholder="Search data sources..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="small"
          sx={{ width: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {["ALL", "CONNECTED", "ACTION REQUIRED", "MANUAL", "AVAILABLE"].map(
            (type) => (
              <Chip
                key={type}
                label={type}
                onClick={() => setFilterType(type)}
                variant={filterType === type ? "filled" : "outlined"}
                sx={{
                  cursor: "pointer",
                  bgcolor: filterType === type ? "#4ade80" : "transparent",
                  color: filterType === type ? "white" : "#374151",
                  "&:hover": {
                    bgcolor: filterType === type ? "#22c55e" : "#f3f4f6",
                  },
                }}
              />
            ),
          )}
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            bgcolor: "#4ade80",
            "&:hover": { bgcolor: "#22c55e" },
            textTransform: "none",
          }}
        >
          Add Source
        </Button>
      </Box>

      {/* Auto-sync Toggle */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "flex-end" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" sx={{ color: "#6b7280" }}>
            Auto-sync all sources
          </Typography>
          <Switch
            checked={autoSync}
            onChange={(e) => setAutoSync(e.target.checked)}
          />
        </Box>
      </Box>

      {/* Table View - Danh sách gọn gàng */}
      <TableContainer
        component={Paper}
        sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#f9fafb" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, width: "30%" }}>
                Data Source
              </TableCell>
              <TableCell sx={{ fontWeight: 600, width: "20%" }}>
                Category
              </TableCell>
              <TableCell sx={{ fontWeight: 600, width: "15%" }}>
                Status
              </TableCell>
              <TableCell sx={{ fontWeight: 600, width: "15%" }}>
                Last Sync
              </TableCell>
              <TableCell sx={{ fontWeight: 600, width: "10%" }}>
                Data Quality
              </TableCell>
              <TableCell sx={{ fontWeight: 600, width: "10%" }} align="center">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSources.map((source) => {
              const statusStyle = getStatusColor(source.status);
              return (
                <TableRow
                  key={source.id}
                  sx={{
                    "&:hover": { bgcolor: "#f9fafb" },
                    transition: "background-color 0.2s",
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      {source.icon}
                      <Box>
                        <Typography
                          variant="body1"
                          sx={{ fontWeight: 600, color: "#1f2937" }}
                        >
                          {source.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#6b7280" }}>
                          {source.description}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={source.category}
                      size="small"
                      sx={{ bgcolor: "#f3f4f6", color: "#374151" }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={statusStyle.icon}
                      label={source.type}
                      size="small"
                      sx={{ bgcolor: statusStyle.bg, color: statusStyle.color }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: "#6b7280" }}>
                      {source.lastSync}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {source.dataQuality > 0 ? (
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: getDataQualityColor(source.dataQuality),
                          }}
                        >
                          {source.dataQuality}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={source.dataQuality}
                          sx={{ width: 60, height: 4, borderRadius: 2 }}
                          color={
                            source.dataQuality >= 90
                              ? "success"
                              : source.dataQuality >= 70
                                ? "warning"
                                : "error"
                          }
                        />
                      </Box>
                    ) : (
                      <Typography variant="body2" sx={{ color: "#9ca3af" }}>
                        Not available
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="center">
                    <Box
                      sx={{ display: "flex", gap: 1, justifyContent: "center" }}
                    >
                      <Button
                        size="small"
                        startIcon={<Refresh />}
                        onClick={() => handleSync(source.id)}
                        disabled={source.status === "disconnected"}
                        sx={{ textTransform: "none", minWidth: "auto" }}
                      >
                        Sync
                      </Button>
                      <Button
                        size="small"
                        startIcon={<Settings />}
                        onClick={() => handleConfigure(source.id)}
                        sx={{ textTransform: "none", minWidth: "auto" }}
                      >
                        Config
                      </Button>
                      {source.type !== "CONNECTED" &&
                        source.type !== "MANUAL" && (
                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<LinkIcon />}
                            onClick={() => handleConnect(source)}
                            sx={{
                              bgcolor: "#4ade80",
                              "&:hover": { bgcolor: "#22c55e" },
                              textTransform: "none",
                              minWidth: "auto",
                            }}
                          >
                            Connect
                          </Button>
                        )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Connection Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Connect {selectedSource?.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Alert severity="info" sx={{ mb: 3 }}>
              This connection requires API authentication. Please have your API
              credentials ready.
            </Alert>
            <TextField
              fullWidth
              label="API Endpoint"
              placeholder="https://api.example.com/v1"
              margin="normal"
            />
            <TextField
              fullWidth
              label="API Key"
              type="password"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Secret Key"
              type="password"
              margin="normal"
            />
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="body2" sx={{ color: "#6b7280" }}>
                Enable automatic sync
              </Typography>
              <Switch defaultChecked />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              alert(`Connecting to ${selectedSource?.name}...`);
              setOpenDialog(false);
            }}
            sx={{ bgcolor: "#4ade80", "&:hover": { bgcolor: "#22c55e" } }}
          >
            Connect
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default DataSources;
