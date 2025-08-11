import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { usePhotoStore } from '@/infra/store/usePhotoStore'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import CirclePlus from 'lucide-react-native/dist/esm/icons/circle-plus'
import { useState } from 'react'
import {
  Alert,
  FlatList,
  Image,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { usePhotoManager } from '../hooks/usePhotoManager'

type PendencyPickPhotoProps = {
  stepId: string
}

export function PendencyPickPhoto({ stepId }: PendencyPickPhotoProps) {
  const { addPhoto, removePhotoById, getPhotosByContext } = usePhotoStore()
  const { PickPhoto, Photos, RemovePhoto } = usePhotoManager(stepId, addPhoto, removePhotoById, getPhotosByContext)
  const { qrData } = useInspectionStore()
  const [currentIndex, setCurrentIndex] = useState(0)
  const photosUri = Photos.slice().reverse()

  const handleLongPress = (id: string, uri: string) => {
    Alert.alert('Opções da Foto', 'Deseja excluir esta imagem?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => RemovePhoto(id, uri),
      },
    ])
  }
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x
    const index = Math.round(offsetX / geometries.widths[40])
    setCurrentIndex(index)
  }

  const handlePress = () => {
    if (!qrData) {
      Alert.alert('Erro', 'Contexto não encontrado para sincronização de foto.')
      return
    }
    PickPhoto('Pendency', qrData)
  }

  return (
    <View style={local.container}>
      {photosUri.length > 0 ? (
        <>
          <FlatList
            data={photosUri}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            style={local.flatlist}
            renderItem={({ item: { id, uri } }) => {
              return (
                <TouchableOpacity
                  style={local.button}
                  onPress={handlePress}
                  onLongPress={() => handleLongPress(id, uri)}
                >
                  <Image style={local.image} source={{ uri }} />
                </TouchableOpacity>
              )
            }}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={local.dotsContainer}>
            {photosUri.map(({ id, uri }, index) => (
              <View key={id} style={[local.dot, currentIndex === index && local.activeDot]} />
            ))}
          </ScrollView>
        </>
      ) : (
        <TouchableOpacity style={local.container} onPress={handlePress}>
          <CirclePlus size={fonts.size.large} color={color.green.main} />
          <Text style={local.text}>Adicionar</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  text: {
    color: color.white,
    fontSize: fonts.size.small,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
  flatlist: {
    height: '100%',
    borderWidth: 1,
    borderColor: color.white,
    width: geometries.widths[35],
    borderRadius: geometries.rounded.regular,
  },
  image: {
    height: '100%',
    resizeMode: 'cover',
    width: geometries.widths[35],
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: geometries.spacing.tiny,
  },
  dot: {
    backgroundColor: color.black,
    width: geometries.spacing.small,
    height: geometries.spacing.small,
    borderRadius: geometries.spacing.tiny,
    marginHorizontal: geometries.spacing.tiny / 2,
    opacity: 0.6,
  },
  activeDot: {
    backgroundColor: color.green.main,
    opacity: 1,
  },
})
