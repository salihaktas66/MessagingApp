import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function MesajYazmaAlani({ mesajGonder }) {
  const [metin, metniGuncelle] = useState('');

  const gonder = () => {
    if (!metin) return; 
    mesajGonder(metin);
    metniGuncelle(''); 
  };

  return (
    <View style={stiller.konteyner}>
      <TextInput
        style={stiller.input}
        underlineColorAndroid="transparent"
        placeholder="Mesaj yazın..."
        value={metin}
        onChangeText={metniGuncelle}
        onSubmitEditing={gonder} 
      />
      <TouchableOpacity onPress={gonder} disabled={!metin}>
        <Text style={[stiller.gonderButonu, !metin && { color: '#CCC' }]}>Gönder</Text>
      </TouchableOpacity>
    </View>
  );
}

const stiller = StyleSheet.create({
  konteyner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#DDD',
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    marginRight: 10,
  },
  gonderButonu: {
    color: '#075E54',
    fontWeight: 'bold',
    fontSize: 16,
  },
});