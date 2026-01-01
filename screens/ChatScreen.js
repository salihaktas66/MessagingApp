import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import MessagingContainer, { INPUT_METHOD } from '../components/MessagingContainer';
import MessageList from '../components/MessageList';
import Toolbar from '../components/Toolbar'; 
import ImageGrid from '../components/ImageGrid';
import { createTextMessage, createImageMessage, createLocationMessage, initialMessages } from '../utils/MessageUtils';


let globalMessages = initialMessages;

export default function ChatScreen() {
  const [messages, setMessages] = useState(globalMessages);
  const [inputMethod, setInputMethod] = useState(INPUT_METHOD.NONE);
  const [isFocused, setIsFocused] = useState(false);


  const addMessage = (message) => {
    const newMessages = [message, ...messages];
    globalMessages = newMessages; 
    setMessages(newMessages);
  };

  const handlePressMessage = (item) => {
    if (item.type === 'text') {
      Alert.alert('Sil', 'Bu mesaj silinsin mi?', [
        { text: 'İptal' },
        { 
          text: 'Sil', 
          onPress: () => {
            const filtered = messages.filter(m => m.id !== item.id);
            globalMessages = filtered;
            setMessages(filtered);
          } 
        }
      ]);
    }
  };

  const handlePressLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { coords: { latitude, longitude } } = position;
      addMessage(createLocationMessage({ latitude, longitude }));
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <MessagingContainer
        inputMethod={inputMethod}
        onChangeInputMethod={setInputMethod}
        renderInputMethodEditor={() => (
          <ImageGrid onPressImage={(uri) => addMessage(createImageMessage(uri))} />
        )}
      >
        <MessageList messages={messages} onPressMessage={handlePressMessage} />
        
        <Toolbar
          isFocused={isFocused}
          onSubmit={(text) => addMessage(createTextMessage(text))}
          onPressCamera={() => {
            setInputMethod(INPUT_METHOD.CUSTOM);
            setIsFocused(false);
          }}
          onPressLocation={handlePressLocation} 
          onChangeFocus={(focused) => {
            setIsFocused(focused);
            if (focused) setInputMethod(INPUT_METHOD.NONE);
          }}
        />
      </MessagingContainer>
    </View>
  );
}