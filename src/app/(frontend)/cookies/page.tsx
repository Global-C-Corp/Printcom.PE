import { legalMetadata, LegalView } from '@/components/views/LegalView'

export const generateMetadata = () => legalMetadata('cookies')

export default function Page() {
  return <LegalView page="cookies" />
}
