import { type ColumnFlag, columnFlagLabels, getColumnFlagLabel } from '@/core/types/columnType'
import { ColumnRepository } from '@/infra/database/repositories/ColumnRepository'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import React, { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { ButtonGreen } from '../buttons/buttonGreen'

export function StatusColumnSection() {
  const { columnId } = useInspectionStore.getState()
  const [selectedFlag, setSelectedFlag] = useState<ColumnFlag>('Blocked')
  const [isListVisible, setIsListVisible] = useState(false)
  const [titleButton, setTitleButton] = useState<string>('Salvar')
  const toggleList = () => setIsListVisible(prev => !prev)

  const handleSelect = (flag: ColumnFlag) => {
    setSelectedFlag(flag)
    setIsListVisible(false)
  }

  useEffect(() => {
    const fetchColumn = async () => {
      if (!columnId) return
      const columnExists = await ColumnRepository.getById(columnId)
      if (!columnExists) {
        Alert.alert('Erro', 'Não foi possível localizar a coluna.')
        return
      }
      if (columnExists) {
        setSelectedFlag(columnExists.flag)
      }
    }
    fetchColumn()
  }, [columnId])

  const handleSave = async () => {
    try {
      await ColumnRepository.update(columnId, {
        flag: selectedFlag,
        updatedAt: new Date(),
        synced: false,
      })
      setTitleButton('Salvo')
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o status da coluna.')
    }
    Alert.alert('Status Atualizado', `Coluna atualizada para: ${getColumnFlagLabel(selectedFlag)}`)
  }

  const flags: { label: string; value: ColumnFlag }[] = Object.entries(columnFlagLabels).map(([value, label]) => ({
    label,
    value: value as ColumnFlag,
  }))

  return (
    <View style={local.container}>
      <Text style={local.title}>Status da Coluna</Text>

      <View style={local.buttons}>
        <TouchableOpacity onPress={toggleList} style={local.dropdownButton}>
          <Text style={local.dropdownText}>{columnFlagLabels[selectedFlag]}</Text>
        </TouchableOpacity>

        <ButtonGreen title={titleButton} onPress={handleSave} />
      </View>

      {isListVisible && (
        <FlatList
          data={flags}
          keyExtractor={item => item.value}
          style={local.list}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleSelect(item.value)} style={local.listItem}>
              <Text style={local.listItemText}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginHorizontal: geometries.spacing.large,
  },
  title: {
    marginTop: geometries.spacing.compact,
    color: color.white,
    alignSelf: 'flex-start',
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.regular,
    paddingVertical: geometries.spacing.small,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    width: geometries.widths[80],
    marginVertical: geometries.spacing.small,
  },
  dropdownButton: {
    backgroundColor: color.gray.light,
    borderRadius: geometries.rounded.compact,
    paddingHorizontal: geometries.spacing.regular,
    paddingVertical: geometries.spacing.small,
    width: '65%',
  },
  dropdownText: {
    color: color.white,
    fontFamily: fonts.style.regular,
    fontSize: fonts.size.small,
    padding: geometries.spacing.tiny,
  },
  list: {
    backgroundColor: color.gray.main,
    width: geometries.widths[100],
    borderRadius: geometries.rounded.regular,
    marginTop: geometries.spacing.tiny,
  },
  listItem: {
    paddingVertical: geometries.spacing.compact,
    paddingHorizontal: geometries.spacing.regular,
    borderBottomColor: color.gray.light,
    borderBottomWidth: 1,
  },
  listItemText: {
    color: color.white,
    fontSize: fonts.size.small,
  },
})
