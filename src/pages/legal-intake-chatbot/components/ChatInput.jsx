import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import VoiceInput from './VoiceInput';

const ChatInput = ({ onSendMessage, currentLanguage, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = () => {
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSend();
    }
  };

  const handleVoiceTranscript = (transcript) => {
    setMessage(transcript);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  return (
    <div className="border-t border-border bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end space-x-3">
          {/* Voice Input */}
          <div className="flex-shrink-0">
            <VoiceInput
              onTranscript={handleVoiceTranscript}
              currentLanguage={currentLanguage}
              isRecording={isRecording}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
            />
          </div>

          {/* Text Input */}
          <div className="flex-1">
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder={
                    currentLanguage === 'en' ?'Type your message or describe your legal issue...' :'अपना संदेश टाइप करें या अपनी कानूनी समस्या का वर्णन करें...'
                  }
                  value={message}
                  onChange={(e) => setMessage(e?.target?.value)}
                  onKeyPress={handleKeyPress}
                  disabled={disabled || isRecording}
                  className="resize-none"
                />
              </div>
              
              <Button
                onClick={handleSend}
                disabled={!message?.trim() || disabled || isRecording}
                size="icon"
                className="h-10 w-10 flex-shrink-0"
              >
                <Icon name="Send" size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="mt-2 text-center">
            <div className="inline-flex items-center space-x-2 text-xs text-destructive">
              <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
              <span>
                {currentLanguage === 'en' ?'Listening... Speak clearly into your microphone' :'सुन रहे हैं... अपने माइक्रोफ़ोन में स्पष्ट रूप से बोलें'
                }
              </span>
            </div>
          </div>
        )}

        {/* Input Hints */}
        <div className="mt-2 text-xs text-muted-foreground text-center">
          {currentLanguage === 'en' ?'Press Enter to send • Use voice input for hands-free typing' :'भेजने के लिए Enter दबाएं • हैंड्स-फ्री टाइपिंग के लिए वॉयस इनपुट का उपयोग करें'
          }
        </div>
      </div>
    </div>
  );
};

export default ChatInput;