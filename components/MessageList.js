import React, { useState } from 'react';
import { 
  FlatList, 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  Modal, 
  Pressable, 
  StatusBar 
} from 'react-native';

export default function MessageList({ messages, onPressMessage }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const formatTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    if (seconds < 60) return `${seconds}s önce`;
    if (minutes < 60) return `${minutes}dk önce`;
    return '1sa önce';
  };

  const renderMessage = ({ item }) => {
    const isMine = item.gonderen === 'Salih Aktaş';

    return (
      <View style={[styles.row, isMine ? styles.rowRight : styles.rowLeft]}>
        <TouchableOpacity 
          onLongPress={() => onPressMessage(item)} 
          onPress={() => {
            if (item.type === 'image') {
              console.log("Resme tıklandı:", item.uri); // Debug için
              setSelectedImage(item.uri);
            }
          }}
          activeOpacity={0.8}
          style={[styles.bubble, isMine ? styles.bubbleRight : styles.bubbleLeft]}
        >
          {!isMine && <Text style={styles.nameLabel}>{item.gonderen}</Text>}
          
          {item.type === 'text' && <Text style={styles.text}>{item.text}</Text>}
          
          {item.type === 'image' && (
            <View>
              <Image source={{ uri: item.uri }} style={styles.image} />
            </View>
          )}
          
          {item.type === 'location' && (
             <View style={styles.locationPlaceholder}>
               <Text>📍 Konum Paylaşıldı</Text>
             </View>
          )}
          
          <Text style={styles.timeText}>{formatTime(item.createdAt)}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        inverted 
        ListFooterComponent={() => (
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>Bugün</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />


      <Modal 
        visible={!!selectedImage} 
        transparent={true} 
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalContainer}>
          <StatusBar barStyle="light-content" backgroundColor="black" />
          <Pressable 
            style={styles.modalBackground} 
            onPress={() => setSelectedImage(null)}
          >
            {selectedImage && (
              <Image 
                source={{ uri: selectedImage }} 
                style={styles.fullImage} 
                resizeMode="contain" 
              />
            )}
            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => setSelectedImage(null)}
            >
              <Text style={styles.closeText}>KAPAT</Text>
            </TouchableOpacity>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: { paddingVertical: 20, paddingHorizontal: 10 },
  headerContainer: { alignItems: 'center', marginBottom: 20, marginTop: 10 },
  headerText: { backgroundColor: '#eee', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, fontSize: 12, color: '#555' },
  row: { flexDirection: 'row', marginBottom: 12 },
  rowRight: { justifyContent: 'flex-end' },
  rowLeft: { justifyContent: 'flex-start' },
  bubble: { padding: 12, borderRadius: 18, maxWidth: '75%' },
  bubbleRight: { backgroundColor: '#DCF8C6', borderBottomRightRadius: 0 },
  bubbleLeft: { backgroundColor: '#FFFFFF', borderBottomLeftRadius: 0, borderWidth: 0.5, borderColor: '#DDD' },
  nameLabel: { fontSize: 10, fontWeight: 'bold', color: '#E91E63', marginBottom: 4 },
  text: { fontSize: 16 },
  image: { width: 220, height: 160, borderRadius: 12, marginTop: 4 },
  locationPlaceholder: { width: 220, height: 100, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center', borderRadius: 12 },
  timeText: { fontSize: 9, color: '#888', alignSelf: 'flex-end', marginTop: 5 },
  

  modalContainer: { 
    flex: 1, 
    backgroundColor: 'black',
    zIndex: 9999 
  },
  modalBackground: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  fullImage: { 
    width: '100%', 
    height: '100%' 
  },
  closeBtn: { 
    position: 'absolute', 
    top: 50, 
    right: 20, 
    padding: 10, 
    backgroundColor: 'rgba(255,255,255,0.3)', 
    borderRadius: 10 
  },
  closeText: { color: 'white', fontWeight: 'bold' }
});