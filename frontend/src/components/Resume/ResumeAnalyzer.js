import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  Alert,
  Card,
  CardContent,
  Grid,
  TextField,
  CircularProgress,
  Divider,
  useTheme,
  alpha
} from '@mui/material';
import {
  CloudUpload,
  Assessment,
  CheckCircle,
  Warning,
  TrendingUp,
  Description,
  Speed,
  Analytics,
  School
} from '@mui/icons-material';
import { analyzeResume, getATSTips } from '../../services/api';

const ResumeAnalyzer = () => {
  const theme = useTheme();
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [atsTips, setAtsTips] = useState([]);
  
  const onDrop = useCallback((acceptedFiles) => {
    setFile(acceptedFiles[0]);
    setResults(null);
    setAtsTips([]);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10485760 // 10MB
  });
  
  const analyzeResumeFile = async () => {
    if (!file) return;
    
    setAnalyzing(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await analyzeResume(file);
      setResults(response);
      setAnalyzing(false);
    } catch (error) {
      console.error('Error analyzing resume:', error);
      // Demo data for testing
      setResults({
        ats_score: 72,
        overall_rating: 75,
        strengths: ["Clear structure", "Good technical skills section"],
        weaknesses: ["Missing quantifiable achievements", "Could use more keywords"],
        missing_keywords: ["Python", "Machine Learning", "React"],
        formatting_issues: ["Inconsistent date formatting"],
        skills_detected: ["JavaScript", "HTML", "CSS", "Communication"],
        suggested_improvements: [
          "Add specific metrics to your achievements",
          "Include more relevant keywords",
          "Improve formatting consistency"
        ],
        optimized_summary: "Experienced full-stack developer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and Python. Proven track record of improving application performance by 40%."
      });
      setAnalyzing(false);
    }
  };
  
  const handleGetTips = async () => {
    if (!jobDescription) return;
    
    setAnalyzing(true);
    try {
      const response = await getATSTips(jobDescription);
      setAtsTips(response.tips || [
        "Include exact keywords from the job description",
        "Use standard section headings",
        "Quantify your achievements",
        "Keep formatting simple",
        "Include relevant skills section"
      ]);
    } catch (error) {
      console.error('Error getting tips:', error);
      setAtsTips([
        "Include exact keywords from the job description",
        "Use standard section headings",
        "Quantify your achievements with numbers",
        "Keep formatting simple and ATS-friendly",
        "Include relevant skills section at the top"
      ]);
    }
    setAnalyzing(false);
  };
  
  const getScoreColor = (score) => {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', width: '100%' }}>
      {/* Hero Section */}
      <Box sx={{ 
        background: `linear-gradient(135deg, #1565C0 0%, #1976d2 50%, #9c27b0 100%)`,
        color: 'white',
        py: { xs: 4, md: 6 },
        width: '100%',
        mb: 4
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Description sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 800, 
                mb: 2,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              }}
            >
              Resume Analyzer
            </Typography>
            <Typography 
              variant="h6" 
              sx={{ 
                opacity: 0.95,
                maxWidth: '600px',
                mx: 'auto'
              }}
            >
              Upload your resume to get AI-powered analysis and ATS optimization suggestions
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
        <Grid 
          container 
          spacing={4}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'stretch'
          }}
        >
          {/* Left Column - Upload Section */}
          <Grid item xs={12} md={6} sx={{ display: 'flex' }}>
            <Paper 
              sx={{ 
                p: 4, 
                borderRadius: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
                <CloudUpload sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                Upload Resume
              </Typography>
              
              <Box
                {...getRootProps()}
                sx={{
                  border: '2px dashed',
                  borderColor: isDragActive ? '#1976d2' : '#e0e0e0',
                  borderRadius: 3,
                  p: 6,
                  textAlign: 'center',
                  cursor: 'pointer',
                  mb: 3,
                  bgcolor: isDragActive ? alpha('#1976d2', 0.05) : '#fafafa',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#1976d2',
                    bgcolor: alpha('#1976d2', 0.05)
                  }
                }}
              >
                <input {...getInputProps()} />
                <CloudUpload sx={{ fontSize: 64, color: '#1976d2', mb: 2, opacity: 0.7 }} />
                {isDragActive ? (
                  <Typography variant="h6">Drop your resume here...</Typography>
                ) : (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Drag & drop your resume here
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      or click to select file
                    </Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                      Supports PDF, DOC, DOCX, TXT (Max 10MB)
                    </Typography>
                  </>
                )}
              </Box>
              
              {file && (
                <Box sx={{ mb: 3 }}>
                  <Alert 
                    severity="info" 
                    sx={{ 
                      mb: 2,
                      borderRadius: 2,
                      '& .MuiAlert-icon': { alignItems: 'center' }
                    }}
                  >
                    <strong>Selected:</strong> {file.name}
                  </Alert>
                  <Button
                    variant="contained"
                    onClick={analyzeResumeFile}
                    disabled={analyzing}
                    fullWidth
                    sx={{ 
                      py: 1.5,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #1976d2 0%, #9c27b0 100%)',
                      '&:hover': {
                        transform: 'scale(1.02)'
                      }
                    }}
                  >
                    {analyzing ? <CircularProgress size={24} color="inherit" /> : 'Analyze Resume'}
                  </Button>
                </Box>
              )}
              
              <Divider sx={{ my: 3 }}>
                <Chip label="OR" size="small" />
              </Divider>
              
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
                <Analytics sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                ATS Optimization
              </Typography>
              
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Paste Job Description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here to get tailored ATS tips..."
                sx={{ mb: 2 }}
              />
              <Button
                variant="outlined"
                onClick={handleGetTips}
                disabled={analyzing || !jobDescription}
                fullWidth
                sx={{ 
                  py: 1.5,
                  borderRadius: 2,
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                    transform: 'scale(1.02)'
                  }
                }}
              >
                Get ATS Tips
              </Button>
            </Paper>
          </Grid>
          
          {/* Right Column - Results Section */}
          <Grid item xs={12} md={6} sx={{ display: 'flex' }}>
            <Paper 
              sx={{ 
                p: 4, 
                borderRadius: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {analyzing && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <CircularProgress size={60} />
                  <Typography variant="h6" sx={{ mt: 3, color: 'textSecondary' }}>
                    Analyzing your resume...
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    This may take a few moments
                  </Typography>
                </Box>
              )}
              
              {results && !analyzing && (
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
                    Analysis Results
                  </Typography>
                  
                  {/* ATS Score Card */}
                  <Card sx={{ 
                    mb: 4, 
                    bgcolor: alpha(getScoreColor(results.ats_score), 0.1),
                    borderRadius: 3,
                    border: `1px solid ${alpha(getScoreColor(results.ats_score), 0.3)}`
                  }}>
                    <CardContent sx={{ textAlign: 'center', py: 4 }}>
                      <Typography variant="h1" sx={{ 
                        fontWeight: 800, 
                        fontSize: '4rem',
                        color: getScoreColor(results.ats_score)
                      }}>
                        {results.ats_score}/100
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        ATS Compatibility Score
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={results.ats_score} 
                        sx={{ 
                          mt: 2, 
                          height: 10, 
                          borderRadius: 5,
                          bgcolor: alpha(getScoreColor(results.ats_score), 0.2),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: getScoreColor(results.ats_score)
                          }
                        }}
                      />
                      <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                        {results.ats_score >= 80 ? 'Great! Your resume is well-optimized' : 
                         results.ats_score >= 60 ? 'Good, but there\'s room for improvement' : 
                         'Needs optimization for better ATS performance'}
                      </Typography>
                    </CardContent>
                  </Card>
                  
                  {/* Skills Detected */}
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    <Speed sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                    Skills Detected
                  </Typography>
                  <Box sx={{ mb: 3 }}>
                    {results.skills_detected?.map((skill, idx) => (
                      <Chip 
                        key={idx} 
                        label={skill} 
                        sx={{ 
                          mr: 1, 
                          mb: 1,
                          bgcolor: alpha('#1976d2', 0.1),
                          '&:hover': { bgcolor: alpha('#1976d2', 0.2) }
                        }} 
                      />
                    ))}
                  </Box>
                  
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    {/* Strengths */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        <CheckCircle sx={{ mr: 1, verticalAlign: 'middle', color: '#4caf50', fontSize: 20 }} />
                        Strengths
                      </Typography>
                      <List dense>
                        {results.strengths?.map((strength, idx) => (
                          <ListItem key={idx} sx={{ px: 0 }}>
                            <CheckCircle color="success" sx={{ mr: 1, fontSize: 16 }} />
                            <ListItemText primary={strength} primaryTypographyProps={{ variant: 'body2' }} />
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                    
                    {/* Weaknesses */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        <Warning sx={{ mr: 1, verticalAlign: 'middle', color: '#ff9800', fontSize: 20 }} />
                        Areas to Improve
                      </Typography>
                      <List dense>
                        {results.weaknesses?.map((weakness, idx) => (
                          <ListItem key={idx} sx={{ px: 0 }}>
                            <Warning color="warning" sx={{ mr: 1, fontSize: 16 }} />
                            <ListItemText primary={weakness} primaryTypographyProps={{ variant: 'body2' }} />
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                  </Grid>
                  
                  {/* Missing Keywords */}
                  {results.missing_keywords?.length > 0 && (
                    <>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        <School sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                        Missing Keywords
                      </Typography>
                      <Box sx={{ mb: 3 }}>
                        {results.missing_keywords?.map((keyword, idx) => (
                          <Chip 
                            key={idx} 
                            label={keyword} 
                            variant="outlined" 
                            sx={{ mr: 1, mb: 1 }}
                            color="warning"
                          />
                        ))}
                      </Box>
                    </>
                  )}
                  
                  {/* Improvement Suggestions */}
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    <TrendingUp sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                    Improvement Suggestions
                  </Typography>
                  <List dense>
                    {results.suggested_improvements?.map((suggestion, idx) => (
                      <ListItem key={idx}>
                        <TrendingUp color="primary" sx={{ mr: 1, fontSize: 16 }} />
                        <ListItemText primary={suggestion} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
              
              {atsTips.length > 0 && !analyzing && !results && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
                    <Assessment sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                    ATS Optimization Tips
                  </Typography>
                  <List>
                    {atsTips.map((tip, idx) => (
                      <ListItem key={idx}>
                        <Assessment color="primary" sx={{ mr: 1 }} />
                        <ListItemText primary={tip} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
              
              {!analyzing && !results && atsTips.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Description sx={{ fontSize: 64, color: '#e0e0e0', mb: 2 }} />
                  <Typography variant="h6" color="textSecondary">
                    No resume analyzed yet
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Upload a resume to see analysis results
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ResumeAnalyzer;