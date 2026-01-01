import React, { useEffect } from 'react';
import { BackHandler, LayoutAnimation, Platform, UIManager, View, Keyboard } from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const INPUT_METHOD = { NONE: 'NONE', KEYBOARD: 'KEYBOARD', CUSTOM: 'CUSTOM' };

export default function MessagingContainer({ 
  children, inputMethod, onChangeInputMethod, renderInputMethodEditor 
}) {

  useEffect(() => {

    const s1 = Keyboard.addListener('keyboardDidShow', () => onChangeInputMethod(INPUT_METHOD.KEYBOARD));

    const s2 = BackHandler.addEventListener('hardwareBackPress', () => {
      if (inputMethod !== INPUT_METHOD.NONE) {
        onChangeInputMethod(INPUT_METHOD.NONE);
        return true;
      }
      return false;
    });

    return () => {
      s1.remove();
      s2.remove();
    };
  }, [inputMethod, onChangeInputMethod]);

  // Geçiş animasyonu
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, zIndex: 1 }}>{children}</View>

      {inputMethod === INPUT_METHOD.CUSTOM && (
        <View style={{ height: 250, backgroundColor: 'white', zIndex: 2 }}>
          {renderInputMethodEditor()}
        </View>
      )}
    </View>
  );
}