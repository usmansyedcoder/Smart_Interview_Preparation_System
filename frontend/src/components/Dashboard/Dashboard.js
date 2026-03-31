import React, { useState, useEffect } from 'react';
import {
  Grid,
  Typography,
  Button,
  Box,
  LinearProgress,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Chip,
  useTheme,
  alpha,
  Container,
  Tooltip,
  Card,
  CardContent
} from '@mui/material';
import {
  School,
  Assessment,
  Timer,
  EmojiEvents,
  ArrowForward,
  Psychology,
  Code,
  DataUsage,
  Business,
  Speed,
  Stars,
  AutoAwesome,
  PlayArrow,
  FileUpload,
  History,
  TrendingDown,
  TrendingUp as TrendingUpIcon,
  BarChart,
  Whatshot,
  CalendarToday,
  AccessTime,
  FormatQuote,
  RocketLaunch,
  WorkspacePremium
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { keyframes } from '@mui/material/styles';

// Animations
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const Dashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState({
    interviewsCompleted: 12,
    averageScore: 78,
    totalPracticeTime: 325,
    skillsImproved: 8,
    streakDays: 15,
    improvementRate: 23
  });

  const [recentSessions, setRecentSessions] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setRecentSessions([
      {
        id: 1,
        domain: "Full Stack Development",
        domainIcon: <Code />,
        date: "2024-03-30",
        score: 92,
        duration: "28 min",
        feedback: "Excellent problem-solving skills!",
        trend: "up"
      },
      {
        id: 2,
        domain: "Machine Learning",
        domainIcon: <Psychology />,
        date: "2024-03-28",
        score: 85,
        duration: "32 min",
        feedback: "Good understanding of algorithms",
        trend: "up"
      },
      {
        id: 3,
        domain: "System Design",
        domainIcon: <DataUsage />,
        date: "2024-03-25",
        score: 76,
        duration: "35 min",
        feedback: "Need more practice on scalability",
        trend: "down"
      },
      {
        id: 4,
        domain: "Behavioral",
        domainIcon: <Business />,
        date: "2024-03-22",
        score: 88,
        duration: "22 min",
        feedback: "Great communication skills!",
        trend: "up"
      }
    ]);
  }, []);

  const getScoreColor = (score) => {
    if (score >= 90) return '#4caf50';
    if (score >= 70) return '#2196f3';
    if (score >= 50) return '#ff9800';
    return '#f44336';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? <TrendingUpIcon sx={{ color: '#4caf50', fontSize: 16 }} /> : <TrendingDown sx={{ color: '#f44336', fontSize: 16 }} />;
  };

  const statsCards = [
    {
      title: "Interviews Completed",
      value: stats.interviewsCompleted,
      icon: <School sx={{ fontSize: 40 }} />,
      color: theme.palette.primary.main,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      subtitle: "+2 this week"
    },
    {
      title: "Average Score",
      value: `${stats.averageScore}%`,
      icon: <Assessment sx={{ fontSize: 40 }} />,
      color: theme.palette.success.main,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      subtitle: `↑ ${stats.improvementRate}% improvement`
    },
    {
      title: "Practice Time",
      value: `${stats.totalPracticeTime} min`,
      icon: <Timer sx={{ fontSize: 40 }} />,
      color: theme.palette.warning.main,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      subtitle: "~5.4 hours total"
    },
    {
      title: "Skills Mastered",
      value: stats.skillsImproved,
      icon: <EmojiEvents sx={{ fontSize: 40 }} />,
      color: theme.palette.secondary.main,
      gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
      subtitle: "Keep going!"
    }
  ];

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', width: '100%' }}>
      {/* Hero Section */}
      <Box sx={{ 
        background: `linear-gradient(135deg, #1565C0 0%, #1976d2 50%, #9c27b0 100%)`,
        color: 'white',
        py: { xs: 6, md: 10 },
        width: '100%'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center" justifyContent="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                <Chip 
                  icon={<Stars sx={{ color: '#ffd700' }} />}
                  label="AI-Powered Interview Coach"
                  sx={{ 
                    mb: 3, 
                    bgcolor: alpha('#ffffff', 0.2), 
                    color: 'white',
                    '& .MuiChip-icon': { color: '#ffd700' }
                  }}
                />
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontWeight: 800, 
                    mb: 2,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                  }}
                >
                  Master Your Interview Skills
                </Typography>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    mb: 3, 
                    opacity: 0.95, 
                    fontSize: { xs: '1.1rem', md: '1.5rem' }
                  }}
                >
                  with AI-Powered Real-Time Feedback
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' }, flexWrap: 'wrap' }}>
                  <Button 
                    component={Link} 
                    to="/interview" 
                    variant="contained" 
                    startIcon={<PlayArrow />}
                    sx={{ 
                      bgcolor: 'white', 
                      color: '#1976d2',
                      borderRadius: 50,
                      px: 4,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': { 
                        bgcolor: alpha('#ffffff', 0.9),
                        transform: 'scale(1.05)'
                      },
                    }}
                  >
                    Start Practice Interview
                  </Button>
                  <Button 
                    component={Link} 
                    to="/resume" 
                    variant="outlined" 
                    startIcon={<FileUpload />}
                    sx={{ 
                      borderColor: 'white', 
                      color: 'white',
                      borderRadius: 50,
                      px: 4,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': { 
                        borderColor: 'white', 
                        bgcolor: alpha('#ffffff', 0.1),
                        transform: 'scale(1.05)'
                      },
                    }}
                  >
                    Analyze Resume
                  </Button>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ 
                animation: `${float} 4s ease-in-out infinite`,
                textAlign: 'center'
              }}>
                <Avatar sx={{ 
                  width: { xs: 150, md: 200 }, 
                  height: { xs: 150, md: 200 }, 
                  margin: '0 auto',
                  bgcolor: alpha('#ffffff', 0.2),
                }}>
                  <AutoAwesome sx={{ fontSize: { xs: 75, md: 100 } }} />
                </Avatar>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Main Content - FULLY CENTERED */}
      <Container maxWidth="lg" sx={{ py: 6, px: { xs: 2, sm: 3 } }}>
        {/* Stats Cards Row - CENTERED */}
        <Grid 
          container 
          spacing={3} 
          sx={{ 
            mb: 6,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          {statsCards.map((stat, index) => (
            <Grid 
              item 
              xs={12} 
              sm={6} 
              md={3} 
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <Paper
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                elevation={hoveredCard === index ? 8 : 1}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  transition: 'all 0.3s ease-in-out',
                  cursor: 'pointer',
                  background: hoveredCard === index ? stat.gradient : 'white',
                  color: hoveredCard === index ? 'white' : 'inherit',
                  transform: hoveredCard === index ? 'translateY(-5px)' : 'translateY(0)',
                  width: '100%',
                  maxWidth: '280px'
                }}
              >
                <Avatar sx={{ 
                  bgcolor: hoveredCard === index ? alpha('#ffffff', 0.2) : alpha(stat.color, 0.1), 
                  width: 70, 
                  height: 70, 
                  margin: '0 auto 16px',
                  color: hoveredCard === index ? 'white' : stat.color,
                }}>
                  {stat.icon}
                </Avatar>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: '2rem' }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                  {stat.title}
                </Typography>
                <Typography variant="caption" sx={{ color: hoveredCard === index ? alpha('#ffffff', 0.8) : 'success.main' }}>
                  {stat.subtitle}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Welcome Card - CENTERED */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: 3,
              bgcolor: alpha('#1976d2', 0.05),
              maxWidth: '800px',
              width: '100%'
            }}
          >
            <RocketLaunch sx={{ fontSize: 50, color: '#1976d2', mb: 2 }} />
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
              Welcome Back! 👋
            </Typography>
            <Typography variant="body1" color="textSecondary">
              You're making great progress! Keep practicing to improve your interview skills. 
              Your next interview could be the one that lands you your dream job!
            </Typography>
          </Paper>
        </Box>

        {/* Performance and Streak Section - CENTERED */}
        <Box sx={{ mb: 6 }}>
          <Grid 
            container 
            spacing={3} 
            sx={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    <BarChart sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
                    Performance Trend
                  </Typography>
                  <Chip label="Last 4 Sessions" size="small" />
                </Box>
                <Box sx={{ height: 280, display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                  {recentSessions.map((session, idx) => (
                    <Box key={idx} sx={{ flex: 1, textAlign: 'center' }}>
                      <Tooltip title={`Score: ${session.score}% - ${session.feedback}`}>
                        <Box sx={{ 
                          height: `${session.score * 2.5}px`, 
                          bgcolor: getScoreColor(session.score),
                          borderRadius: '8px 8px 0 0',
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          '&:hover': { opacity: 0.8, transform: 'scaleX(1.02)' }
                        }} />
                      </Tooltip>
                      <Typography variant="caption" sx={{ mt: 1.5, display: 'block', fontWeight: 600 }}>
                        {session.domain.split(' ')[0]}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {session.score}%
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                bgcolor: alpha('#ff9800', 0.05),
                height: '100%'
              }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  <Whatshot sx={{ mr: 1, color: '#ff6b6b', verticalAlign: 'middle' }} />
                  Current Streak
                </Typography>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Typography variant="h1" sx={{ fontWeight: 800, color: '#ff6b6b', fontSize: '3.5rem' }}>
                    {stats.streakDays}
                  </Typography>
                  <Typography variant="h6">Days in a row!</Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(stats.streakDays / 30) * 100} 
                  sx={{ height: 8, borderRadius: 4, mb: 2 }}
                />
                <Typography variant="caption" color="textSecondary" sx={{ display: 'block', textAlign: 'center' }}>
                  {30 - stats.streakDays} more days to reach 30-day streak!
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Recent Sessions Section - EQUAL SIZED CARDS */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
          <History sx={{ mr: 1, verticalAlign: 'middle', color: '#1976d2' }} />
          Recent Interview Sessions
        </Typography>
        
        <Box sx={{ mb: 6 }}>
          <Grid 
            container 
            spacing={3}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'stretch'
            }}
          >
            {/* Left Card - Recent Sessions List */}
            <Grid item xs={12} md={7} sx={{ display: 'flex' }}>
              <Paper sx={{ 
                borderRadius: 3, 
                overflow: 'hidden',
                width: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <List sx={{ flex: 1 }}>
                  {recentSessions.map((session, index) => (
                    <React.Fragment key={session.id}>
                      <ListItem 
                        sx={{ 
                          py: 2,
                          px: 3,
                          '&:hover': { bgcolor: alpha('#1976d2', 0.05) }
                        }}
                      >
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: alpha(getScoreColor(session.score), 0.1), color: getScoreColor(session.score) }}>
                            {session.domainIcon}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                {session.domain}
                              </Typography>
                              {getTrendIcon(session.trend)}
                            </Box>
                          }
                          secondary={
                            <>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                                  <Typography variant="caption">{session.date}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                                  <Typography variant="caption">{session.duration}</Typography>
                                </Box>
                              </Box>
                              <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                                {session.feedback}
                              </Typography>
                            </>
                          }
                        />
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h5" sx={{ fontWeight: 700, color: getScoreColor(session.score) }}>
                            {session.score}%
                          </Typography>
                          <Button 
                            component={Link} 
                            to="/interview" 
                            size="small" 
                            variant="outlined"
                            endIcon={<ArrowForward />}
                            sx={{ mt: 1 }}
                          >
                            Retake
                          </Button>
                        </Box>
                      </ListItem>
                      {index < recentSessions.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </Grid>

            {/* Right Card - Quick Actions */}
            <Grid item xs={12} md={5} sx={{ display: 'flex' }}>
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Quick Actions
                </Typography>
                
                <Button
                  fullWidth
                  variant="contained"
                  component={Link}
                  to="/interview"
                  startIcon={<PlayArrow />}
                  sx={{ 
                    mb: 2,
                    py: 1.5,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #1976d2 0%, #9c27b0 100%)',
                    '&:hover': { transform: 'scale(1.02)' }
                  }}
                >
                  Start New Interview
                </Button>
                
                <Button
                  fullWidth
                  variant="outlined"
                  component={Link}
                  to="/resume"
                  startIcon={<FileUpload />}
                  sx={{ 
                    mb: 3,
                    py: 1.5,
                    borderRadius: 3,
                    '&:hover': { transform: 'scale(1.02)' }
                  }}
                >
                  Analyze Resume
                </Button>
                
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Recommended Topics
                </Typography>
                {[
                  { name: "Data Structures & Algorithms", progress: 75, icon: <Speed /> },
                  { name: "System Design", progress: 60, icon: <DataUsage /> },
                  { name: "Behavioral Questions", progress: 85, icon: <Business /> },
                  { name: "Technical Concepts", progress: 70, icon: <Code /> }
                ].map((topic, idx) => (
                  <Box key={idx} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption">{topic.name}</Typography>
                      <Typography variant="caption" color="primary">{topic.progress}%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={topic.progress} sx={{ height: 6, borderRadius: 3 }} />
                  </Box>
                ))}
                
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Achievement Badges
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip icon={<WorkspacePremium />} label="10 Interviews" size="small" variant="outlined" />
                  <Chip icon={<Stars />} label="Top Performer" size="small" variant="outlined" />
                  <Chip icon={<Whatshot />} label="15 Day Streak" size="small" variant="outlined" />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Quote */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <FormatQuote sx={{ fontSize: 36, color: '#1976d2', mb: 1, opacity: 0.5 }} />
          <Typography variant="body1" color="textSecondary" sx={{ fontStyle: 'italic' }}>
            "Success is where preparation and opportunity meet. Keep practicing, keep improving!"
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;