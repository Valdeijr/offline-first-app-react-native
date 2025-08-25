import { SprintFactory } from '@/core/domain/sprintDomain/sprintFactory'
import { useAdapterTest } from '@/features/dev/useAdapterTest'
import { realmFileLocate, resetRealm } from '@/infra/database/realm'
import { useSprintStore } from '@/infra/store/useSprintStore'
import { SyncService } from '@/infra/sync/syncService'
import { ButtonGreen } from '@/ui/components/buttons/ButtonGreen'
import { geometries } from '@/ui/themes/Geometries'
import { Text, View } from 'react-native'

export default function DevTools() {
  const handleCreateSprint = (item: string) => {
    const sprint = SprintFactory.createSprintByHandlerName(item)
    useSprintStore.getState().create(item, sprint.steps)
    sprint.steps.forEach((step, index) => {
      console.log(`${index + 1}. ${step.description}`)
    })
    console.log(sprint)
  }

  const { readLocal, fetchApi } = useAdapterTest()
  const syncer = new SyncService()
  return (
    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center' }}>
      <Text>Tela dos pikas das galaxias</Text>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: geometries.spacing.regular,
        }}
      >
        <View style={{ flexDirection: 'column' }}>
          <ButtonGreen onPress={resetRealm} title="RESET DB" width={geometries.widths[40]} />
          <ButtonGreen onPress={readLocal} title="READ LOCAL" width={geometries.widths[40]} />
          <ButtonGreen onPress={fetchApi} title="READ API" width={geometries.widths[40]} />
          <ButtonGreen onPress={realmFileLocate} title="REALM FILE" width={geometries.widths[40]} />
        </View>
        <View style={{ flexDirection: 'column' }}>
          <ButtonGreen onPress={() => handleCreateSprint('mecanica')} title="Gerar Mec" width={geometries.widths[40]} />
          <ButtonGreen
            onPress={() => handleCreateSprint('eletrica')}
            title="Gerar eletric"
            width={geometries.widths[40]}
          />
          <ButtonGreen
            onPress={() => handleCreateSprint('acabamento')}
            title="Gerar acab"
            width={geometries.widths[40]}
          />
          <ButtonGreen
            onPress={() => handleCreateSprint('gaveta')}
            title="Gerar gaveta"
            width={geometries.widths[40]}
          />
          <ButtonGreen
            onPress={() => handleCreateSprint('testes')}
            title="Gerar testes"
            width={geometries.widths[40]}
          />
        </View>
      </View>
    </View>
  )
}
