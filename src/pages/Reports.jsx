import React, { useRef } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { esgReportTemplate } from "./esgTemplateData";

// ==========================================
// BỔ SUNG: Component Trang Bìa (Cover Page)
// ==========================================
const CoverPage = () => {
  return (
    <Box
      sx={{
        // Thiết lập chiều cao xấp xỉ 1 trang A4 (ở độ phân giải 96dpi)
        // để khi xuất PDF canvas sẽ cắt trang đẹp hơn.
        minHeight: "1122px",
        display: "flex",
        flexDirection: "column",
        p: { xs: 4, md: 8 },
        bgcolor: "white",
        // Thêm ngắt trang bên dưới để đảm bảo nội dung sau không dính vào bìa
        pageBreakAfter: "always",
      }}
    >
      {/* Header Trang Bìa (Logo & Tên Doanh nghiệp) */}
      <Box
        sx={{
          display: "flex",
          border: "1px solid black",
          width: "80%",
          mx: "auto",
          mt: 5,
          mb: 15,
        }}
      >
        <Box
          sx={{
            flex: 1,
            p: 2,
            borderRight: "1px solid black",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography fontWeight="bold" fontSize="1.1rem">
            [LOGO DOANH NGHIỆP]
          </Typography>
        </Box>
        <Box
          sx={{
            flex: 1,
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <Typography
            fontWeight="bold"
            fontSize="1.2rem"
            sx={{ color: "#2e7d32" }}
          >
            [TÊN DOANH NGHIỆP TẠI ĐÂY]
          </Typography>
        </Box>
      </Box>

      {/* Tiêu đề chính */}
      <Box sx={{ textAlign: "center", mb: "auto", mt: 10 }}>
        <Typography
          variant="h2"
          fontWeight={800}
          sx={{ color: "#1B5E20", mb: 3, letterSpacing: 1 }}
        >
          Sustainable Development Report
        </Typography>
        <Typography variant="h4" fontWeight={700} sx={{ color: "#4CAF50" }}>
          (ESG REPORT)
        </Typography>
      </Box>

      {/* Chú thích hình ảnh ở cuối trang */}
      <Box sx={{ textAlign: "center", mt: "auto", mb: 5, px: 5 }}>
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            fontStyle: "italic",
            fontSize: "1.1rem",
          }}
        >
          [HÌNH ẢNH CHỦ ĐỀ: Chèn hình ảnh chất lượng cao về nhà máy xanh, công
          nghệ hiện đại, sản phẩm tái chế hoặc năng lượng tái tạo tại đây]
        </Typography>
      </Box>
    </Box>
  );
};

// ==========================================
// Component hiển thị nội dung section (Giữ nguyên)
// ==========================================
const RenderContent = ({ section }) => {
  return (
    <Box>
      {section.content && (
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mb: section.type !== "text" ? 2 : 3,
            fontSize: "1.1rem",
            lineHeight: 1.7,
          }}
        >
          {section.content}
        </Typography>
      )}

      {section.type === "table" && (
        <TableContainer component={Paper} variant="outlined" sx={{ my: 2 }}>
          <Table size="medium">
            <TableHead sx={{ bgcolor: "#f1f5f9" }}>
              <TableRow>
                {section.headers.map((h) => (
                  <TableCell key={h} sx={{ fontSize: "1.1rem" }}>
                    <strong>{h}</strong>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {section.rows.map((row, i) => (
                <TableRow key={i}>
                  {row.map((cell, j) => (
                    <TableCell
                      key={j}
                      sx={{ fontSize: "1.05rem", lineHeight: 1.6 }}
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {section.type === "list" && (
        <List sx={{ mt: 1 }}>
          {section.items.map((item, i) => (
            <ListItem key={i} alignItems="flex-start" sx={{ px: 0, mb: 1 }}>
              <ListItemText
                primaryTypographyProps={{
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
                secondaryTypographyProps={{
                  fontSize: "1.05rem",
                  lineHeight: 1.6,
                  color: "text.secondary",
                }}
                primary={item.label}
                secondary={item.desc}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

// ==========================================
// Component Chính
// ==========================================
export default function ESGReportPage() {
  const data = esgReportTemplate;
  const reportRef = useRef();

  const handleExportPDF = async () => {
    const element = reportRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgHeight = (canvas.height * pdfWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`ESG_Report_${data.meta.year}.pdf`);
  };

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 5 }}>
      <Container maxWidth="lg">
        {/* Nút xuất PDF */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleExportPDF}
            sx={{ fontSize: "1.1rem", fontWeight: "bold", px: 4, py: 1.5 }}
          >
            Xuất PDF (jsPDF)
          </Button>
        </Box>

        {/* Bắt đầu vùng xuất PDF */}
        <Box ref={reportRef} sx={{ bgcolor: "white", pb: 5 }}>
          {/* 1. HIỂN THỊ TRANG BÌA */}
          <CoverPage />

          {/* 2. NỘI DUNG BÁO CÁO BÊN DƯỚI */}
          {/* Thêm pt (padding-top) để cách trang nội dung ra một chút khi cuộn */}
          <Box sx={{ pt: 4 }}>
            <Box sx={{ p: { xs: 3, md: 6 }, pb: 2 }}>
              <Typography
                variant="h3"
                fontWeight={800}
                gutterBottom
                color="primary"
              >
                {data.meta.year}
              </Typography>
              <Typography variant="h5" color="textSecondary">
                {data.meta.companyName}
              </Typography>
            </Box>

            <Grid container spacing={4}>
              <Grid item xs={12}>
                <Paper
                  sx={{
                    p: { xs: 3, md: 6 },
                    borderRadius: 0,
                    boxShadow: "none",
                  }}
                >
                  {data.sections.map((sec) => (
                    <Box key={sec.id} sx={{ mb: 6 }}>
                      <Typography
                        variant="h4"
                        fontWeight={700}
                        color="primary"
                        gutterBottom
                        sx={{ fontSize: "1.8rem" }}
                      >
                        {sec.id}. {sec.title}
                      </Typography>
                      <Divider sx={{ mb: 3, borderColor: "primary.light" }} />

                      {sec.children ? (
                        sec.children.map((child) => (
                          <Box key={child.id} sx={{ ml: 4, mb: 4 }}>
                            <Typography
                              variant="h6"
                              fontWeight={600}
                              sx={{ fontSize: "1.3rem", mb: 1 }}
                            >
                              {child.id} {child.title}
                            </Typography>
                            <RenderContent section={child} />
                          </Box>
                        ))
                      ) : (
                        <RenderContent section={sec} />
                      )}
                    </Box>
                  ))}
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
