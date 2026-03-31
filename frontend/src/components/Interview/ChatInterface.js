import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Chip,
  IconButton,
  Avatar,
  Divider,
  Alert,
  LinearProgress
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import MicIcon from '@mui/icons-material/Mic';
import StopIcon from '@mui/icons-material/Stop';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import { startInterview, submitResponse, endInterview } from '../../services/api';
import { useVoiceRecognition } from '../../hooks/useVoiceRecognition';

const ChatInterface = ({ userId, domain }) => {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [interviewActive, setInterviewActive] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [sessionComplete, setSessionComplete] = useState(false);
  const messagesEndRef = useRef(null);
  
  const { isListening, transcript, startListening, stopListening } = useVoiceRecognition();
  
  useEffect(() => {
    if (transcript) {
      setCurrentInput(transcript);
    }
  }, [transcript]);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleStartInterview = async () => {
    setLoading(true);
    try {
      const response = await startInterview(userId, domain);
      setSessionId(response.session_id);
      setMessages([
        {
          role: 'assistant',
          content: response.first_question,
          timestamp: new Date()
        }
      ]);
      setInterviewActive(true);
    } catch (error) {
      console.error('Error starting interview:', error);
      alert('Failed to start interview. Please try again.');
    }
    setLoading(false);
  };
  
  const handleSubmitResponse = async () => {
    if (!currentInput.trim() || !sessionId) return;
    
    const userMessage = {
      role: 'user',
      content: currentInput,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setCurrentInput('');
    setLoading(true);
    
    try {
      const response = await submitResponse(sessionId, currentInput);
      
      // Show feedback
      if (response.feedback) {
        setFeedback(response.feedback);
        setTimeout(() => setFeedback(null), 5000);
      }
      
      const assistantMessage = {
        role: 'assistant',
        content: response.question,
        timestamp: new Date(),
        feedback: response.feedback
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error submitting response:', error);
      alert('Failed to submit response. Please try again.');
    }
    setLoading(false);
  };
  
  const handleEndInterview = async () => {
    if (!sessionId) return;
    
    setLoading(true);
    try {
      const finalResults = await endInterview(sessionId);
      setSessionComplete(true);
      setFeedback(null);
      
      // Add final results to messages
      setMessages(prev => [
        ...prev,
        {
          role: 'system',
          content: `Interview Complete! Overall Score: ${finalResults.overall_score}/100`,
          timestamp: new Date(),
          isResult: true,
          results: finalResults
        }
      ]);
      setInterviewActive(false);
    } catch (error) {
      console.error('Error ending interview:', error);
    }
    setLoading(false);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitResponse();
    }
  };
  
  if (!interviewActive && !sessionComplete) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <SmartToyIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            Ready for Your Interview?
          </Typography>
          <Typography variant="body1" paragraph>
            You'll have a dynamic conversation with our AI interviewer.
            Answer naturally, and you'll receive real-time feedback.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleStartInterview}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Start Interview'}
          </Button>
        </Paper>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Paper sx={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', borderRadius: 1 }}>
          <Typography variant="h6">
            {domain.replace('_', ' ').toUpperCase()} Interview
          </Typography>
          {interviewActive && (
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              onClick={handleEndInterview}
              sx={{ position: 'absolute', right: 16, top: 16 }}
            >
              End Interview
            </Button>
          )}
        </Box>
        
        {/* Feedback Alert */}
        {feedback && (
          <Alert severity="info" sx={{ m: 2 }}>
            <Typography variant="body2">
              <strong>Score: {feedback.score}/100</strong> - {feedback.feedback}
            </Typography>
          </Alert>
        )}
        
        {/* Messages Area */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
          {messages.map((message, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                mb: 2
              }}
            >
              <Box sx={{ maxWidth: '70%' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar sx={{ bgcolor: message.role === 'user' ? 'secondary.main' : 'primary.main', mr: 1 }}>
                    {message.role === 'user' ? <PersonIcon /> : <SmartToyIcon />}
                  </Avatar>
                  <Typography variant="caption" color="textSecondary">
                    {message.timestamp?.toLocaleTimeString()}
                  </Typography>
                </Box>
                <Card sx={{ bgcolor: message.role === 'user' ? 'primary.light' : 'grey.100' }}>
                  <CardContent>
                    <Typography variant="body1" style={{ whiteSpace: 'pre-wrap' }}>
                      {message.content}
                    </Typography>
                    
                    {message.feedback && (
                      <Box sx={{ mt: 2, pt: 1, borderTop: 1, borderColor: 'divider' }}>
                        <Typography variant="caption" color="textSecondary">
                          Feedback: Score {message.feedback.score}/100
                        </Typography>
                        <Typography variant="caption" display="block" color="textSecondary">
                          {message.feedback.feedback}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Box>
            </Box>
          ))}
          
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
              <CircularProgress size={30} />
            </Box>
          )}
          
          <div ref={messagesEndRef} />
        </Box>
        
        {/* Input Area */}
        {interviewActive && !sessionComplete && (
          <Paper sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                multiline
                maxRows={4}
                placeholder="Type your answer here..."
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
                variant="outlined"
                size="small"
              />
              <IconButton
                color={isListening ? 'error' : 'primary'}
                onClick={isListening ? stopListening : startListening}
                disabled={loading}
              >
                {isListening ? <StopIcon /> : <MicIcon />}
              </IconButton>
              <IconButton
                color="primary"
                onClick={handleSubmitResponse}
                disabled={loading || !currentInput.trim()}
              >
                <SendIcon />
              </IconButton>
            </Box>
            {isListening && (
              <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                Listening... Speak clearly
              </Typography>
            )}
          </Paper>
        )}
      </Paper>
    </Container>
  );
};

export default ChatInterface;