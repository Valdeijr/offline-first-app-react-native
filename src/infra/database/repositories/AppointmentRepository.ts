import type { Appointment } from '@/core/types/appointmentType'
import { getRealm } from '@/infra/database/realm'

export const AppointmentRepository = {
  async getAll(): Promise<Appointment[]> {
    const realm = await getRealm()
    const results = realm.objects<Appointment>('Appointment')
    return results.map(a => ({ ...a }))
  },

  async getById(id: string): Promise<Appointment | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Appointment>('Appointment', id)
    return result ? { ...result } : null
  },

  async create(data: Appointment): Promise<void> {
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Appointment', data, true)
      })
    } catch (err) {
      console.error('Erro ao criar no realm', err)
    }
  },

  async update(id: string, partial: Partial<Appointment>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Appointment>('Appointment', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey<Appointment>('Appointment', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
