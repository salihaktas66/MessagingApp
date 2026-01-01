import React from 'react';
import { Dimensions, FlatList, PixelRatio, StyleSheet } from 'react-native';

export default function Grid({ renderItem, numColumns = 4, itemMargin = StyleSheet.hairlineWidth, ...rest }) {
  const renderGridItem = (info) => {
    const { index } = info;
    const { width } = Dimensions.get('window');

    const size = PixelRatio.roundToNearestPixel((width - itemMargin * (numColumns - 1)) / numColumns);
    const marginLeft = index % numColumns === 0 ? 0 : itemMargin;
    const marginTop = index < numColumns ? 0 : itemMargin;

    return renderItem({ ...info, size, marginLeft, marginTop });
  };

  return <FlatList {...rest} renderItem={renderGridItem} numColumns={numColumns} />;
}