import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInput = ({ onTranscript, currentLanguage, isRecording, onStartRecording, onStopRecording }) => {
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
  }, []);

  const handleStartRecording = () => {
    if (!isSupported) {
      alert(currentLanguage === 'en' ?'Voice input is not supported in your browser' :'आपके ब्राउज़र में वॉयस इनपुट समर्थित नहीं है'
      );
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      onStartRecording();
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event?.resultIndex; i < event?.results?.length; i++) {
        const transcript = event?.results?.[i]?.[0]?.transcript;
        if (event?.results?.[i]?.isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      setTranscript(finalTranscript + interimTranscript);
    };

    recognition.onend = () => {
      onStopRecording();
      if (transcript?.trim()) {
        onTranscript(transcript?.trim());
        setTranscript('');
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event?.error);
      onStopRecording();
    };

    recognition?.start();
  };

  const handleStopRecording = () => {
    onStopRecording();
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="flex flex-col items-center space-y-2">
      <Button
        variant={isRecording ? "destructive" : "outline"}
        size="icon"
        onClick={isRecording ? handleStopRecording : handleStartRecording}
        className={`w-12 h-12 rounded-full ${isRecording ? 'animate-pulse' : ''}`}
      >
        <Icon 
          name={isRecording ? "MicOff" : "Mic"} 
          size={20} 
        />
      </Button>
      
      {isRecording && (
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <div className="w-1 h-1 bg-destructive rounded-full animate-pulse"></div>
            <span className="text-xs text-destructive font-medium">
              {currentLanguage === 'en' ? 'Recording...' : 'रिकॉर्डिंग...'}
            </span>
          </div>
          {transcript && (
            <div className="text-xs text-muted-foreground max-w-xs">
              {transcript}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VoiceInput;