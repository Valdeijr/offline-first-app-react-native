import { fonts } from '@/ui/themes/Fonts'
import { color } from '@/ui/themes/colors'
import ChevronDown from 'lucide-react-native/dist/esm/icons/chevron-down'
import React, { useState } from 'react'
import { FlatList, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View, type ViewStyle } from 'react-native'

type Option<T> = { label: string; value: T }

type ButtonFilterProps<T extends string | null> = {
  data: Option<NonNullable<T>>[] // lista original SEM "nenhum"
  selectedValue: T
  onSelect: (value: T) => void
  placeholder: string
  style?: ViewStyle
}

export function ButtonFilter<T extends string | null>({
  data,
  selectedValue,
  onSelect,
  placeholder,
  style = {},
}: ButtonFilterProps<T>) {
  const [isOpen, setIsOpen] = useState(false)

  // lista com "Nenhum" + demais itens
  const extendedData: Option<T>[] = [{ label: 'Nenhum', value: null as T }, ...data]

  const label = extendedData.find(d => d.value === selectedValue)?.label || placeholder

  return (
    <>
      <TouchableOpacity onPress={() => setIsOpen(true)} style={[styles.container, style]}>
        <Text style={styles.text}>{label}</Text>
        <ChevronDown size={fonts.size.medium} color={color.flag.green} />
      </TouchableOpacity>

      <Modal visible={isOpen} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setIsOpen(false)}>
          <View style={styles.dropdown}>
            <FlatList
              data={extendedData}
              keyExtractor={(item, index) => String(item.value ?? `none-${index}`)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => {
                    onSelect(item.value)
                    setIsOpen(false)
                  }}
                >
                  <Text style={styles.itemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    height: 40,
    backgroundColor: color.gray.light,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  text: {
    color: color.white,
    fontSize: fonts.size.compact,
    fontFamily: fonts.style.regular,
  },
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdown: {
    backgroundColor: color.gray.dark,
    borderRadius: 8,
    paddingVertical: 8,
    width: 200,
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  itemText: {
    color: color.white,
    fontSize: fonts.size.small,
  },
})
