import { legalMetadata, LegalView } from '@/components/views/LegalView'

export const generateMetadata = () => legalMetadata('confidentialite')

export default function Page() {
  return <LegalView page="confidentialite" />
}
