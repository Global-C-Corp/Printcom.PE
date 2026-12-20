import { legalMetadata, LegalView } from '@/components/views/LegalView'

export const generateMetadata = () => legalMetadata('conditions-commerciales')

export default function Page() {
  return <LegalView page="conditions-commerciales" />
}
