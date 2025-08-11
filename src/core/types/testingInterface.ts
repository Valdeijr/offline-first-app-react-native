export interface AmbientData {
  temperature: number
  humidity: number
}

export interface Equipment {
  id: string
  name: string
  type: 'megohmetro' | 'hipot' | 'multimetro' | 'termohidrometro' | 'outro'
  serialNumber: string
  calibrationDate: string
}

export interface DielectricTest {
  id: string
  equipmentId: string
  measurementRS: number
  measurementRT: number
  measurementST: number
  measurementRST: number
}
