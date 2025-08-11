import type { QRCodeData } from '@/core/types/qrCodeType'

export function extractDataFromQRCode(data: string): QRCodeData | null {
  try {
    const osMatch = data.match(/OS:\s*(\d+)/)
    const projectNumberMatch = data.match(/N° do Projeto:\s*([^\n]+)/)
    const areaNumberMatch = data.match(/N° Área:\s*([^\n]+)/)
    const areaDescriptionMatch = data.match(/Descrição Área:\s*([^\n]+)/)
    const projectDescriptionMatch = data.match(/Descrição do Projeto:\s*([^\n]+)/)
    const clientNameMatch = data.match(/Nome do Cliente:\s*([^\n]+)/)
    const productMatch = data.match(/Produto:\s*(\d+)/)
    const panelTypeMatch = data.match(/Tipo Painel:\s*([^\n]+)/)
    const normMatch = data.match(/Norma aplicada:\s*([^\n]+)/)
    const managerIdMatch = data.match(/ID Gestor do Projeto:\s*(\d+)/)
    const totalPanelsMatch = data.match(/Quantidade Total Paineis:\s*(\d+)/)
    const productDescriptionMatch = data.match(/Descrição Produto:\s*([^\n]+)/)
    const columnMatch = data.match(/Coluna:\s*(\d+)/)
    const taskMatch = data.match(/Tarefa:\s*(\d+)/)

    if (!osMatch || !projectNumberMatch || !clientNameMatch) {
      console.error('Erro: Dados obrigatórios ausentes no QR Code.')
      return null
    }

    return {
      os: Number.parseInt(osMatch[1], 10),
      projectNumber: projectNumberMatch[1].trim(),
      areaNumber: areaNumberMatch ? areaNumberMatch[1].trim() : '',
      areaDescription: areaDescriptionMatch ? areaDescriptionMatch[1].trim() : '',
      projectDescription: projectDescriptionMatch ? projectDescriptionMatch[1].trim() : '',
      clientName: clientNameMatch[1].trim(),
      product: productMatch ? Number.parseInt(productMatch[1], 10) : 0,
      panelType: panelTypeMatch ? panelTypeMatch[1].trim() : '',
      norm: normMatch ? normMatch[1].trim() : '',
      managerId: managerIdMatch ? Number.parseInt(managerIdMatch[1], 10) : 0,
      totalPanels: totalPanelsMatch ? Number.parseInt(totalPanelsMatch[1], 10) : 0,
      productDescription: productDescriptionMatch ? productDescriptionMatch[1].trim() : '',
      column: columnMatch ? Number.parseInt(columnMatch[1], 10) : 0,
      task: taskMatch ? Number.parseInt(taskMatch[1], 10) : 0,
    }
  } catch (error) {
    console.error('Erro ao processar QR Code:', error)
    return null
  }
}
