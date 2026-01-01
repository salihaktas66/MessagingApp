import React, { useState, useEffect, useRef } from 'react';
import { Image, TouchableOpacity, StyleSheet, PermissionsAndroid, Platform } from 'react-native';
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import Grid from './Grid';

export default function ImageGrid({ onPressImage }) {
  const [images, setImages] = useState([]);
  const cursor = useRef(null);
  const loading = useRef(false);

  useEffect(() => {
    getImages();
  }, []);

  const getImages = async (after) => {
    if (loading.current) return;
    loading.current = true;


    if (Platform.OS === 'android') {
      const permission = Platform.Version >= 33 
        ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES 
        : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

      const hasPermission = await PermissionsAndroid.check(permission);
      
      if (!hasPermission) {
        const status = await PermissionsAndroid.request(permission);
        if (status !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log("Galeri izni reddedildi");
          loading.current = false;
          return;
        }
      }
    }


    try {
      const results = await CameraRoll.getPhotos({
        first: 20,
        after,
        assetType: 'Photos',
      });

      const { edges, page_info: { has_next_page, end_cursor } } = results;


      const loadedImages = edges.map(item => ({ uri: item.node.image.uri }));

      setImages(prevImages => prevImages.concat(loadedImages));
      

      cursor.current = has_next_page ? end_cursor : null;
    } catch (error) {
      console.log("Fotoğraflar yüklenirken hata oluştu:", error);
    } finally {
      loading.current = false;
    }
  };

  const renderItem = ({ item: { uri }, size, marginTop, marginLeft }) => (
    <TouchableOpacity 
      onPress={() => onPressImage(uri)} 
      style={{ width: size, height: size, marginTop, marginLeft }}
    >
      <Image source={{ uri }} style={styles.image} />
    </TouchableOpacity>
  );

  return (
    <Grid
      data={images}
      renderItem={renderItem}
      keyExtractor={(item, index) => item.uri + index}
      onEndReached={() => {
        if (cursor.current) {
          getImages(cursor.current);
        }
      }}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
});