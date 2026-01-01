// @ts-nocheck
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

export default function MainScreen({ navigation }) {
  const sohbetler = [
    { id: '1', isim: 'Metin Özşahin', sonMesaj: 'Evet hocam ödevlerimi yapıyorum.', saat: '14:53' }
  ];

  return (
    <View style={stiller.konteyner}>
      <FlatList
        data={sohbetler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={stiller.sohbetSatiri}
            onPress={() => navigation.navigate('ChatScreen', { kullaniciAdi: item.isim })}
          >
            <View style={stiller.avatar}><Text style={stiller.avatarMetin}>M</Text></View>
            <View style={stiller.metinAlani}>
              <Text style={stiller.isim}>{item.isim}</Text>
              <Text style={stiller.sonMesaj}>{item.sonMesaj}</Text>
            </View>
            <Text style={stiller.saat}>{item.saat}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  konteyner: { flex: 1, backgroundColor: 'white' },
  sohbetSatiri: { flexDirection: 'row', padding: 15, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#075E54', justifyContent: 'center', alignItems: 'center' },
  avatarMetin: { color: 'white', fontWeight: 'bold' },
  metinAlani: { flex: 1, marginLeft: 15 },
  isim: { fontWeight: 'bold', fontSize: 16 },
  sonMesaj: { color: 'gray', marginTop: 2 },
  saat: { fontSize: 12, color: '#999' }
});