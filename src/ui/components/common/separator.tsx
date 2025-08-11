import React from 'react'
import { StyleSheet, View, type ViewStyle } from 'react-native'
import { color } from '../../themes/colors'
import { fonts } from '../../themes/fonts'
import { geometries } from '../../themes/geometries'

type SeparatorProps = {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
  style?: ViewStyle
}

const Separator = ({ orientation = 'horizontal', decorative = true, style }: SeparatorProps) => {
  const separatorStyle = orientation === 'horizontal' ? styles.horizontal : styles.vertical

  return <View style={[separatorStyle, style]} accessibilityElementsHidden={decorative} />
}

const styles = StyleSheet.create({
  horizontal: {
    marginVertical: fonts.size.compact,
    height: 2,
    width: geometries.widths[70],
    backgroundColor: color.gray.light, // substitua com a cor desejada (ex: cor de borda)
  },
  vertical: {
    height: geometries.heights[70],
    width: 1,
    backgroundColor: '#e0e0e0',
  },
})

export default Separator
