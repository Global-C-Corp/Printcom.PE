import { legalMetadata, LegalView } from '@/components/views/LegalView'

export const generateMetadata = () => legalMetadata('mentions-legales')

export default function Page() {
  return <LegalView page="mentions-legales" />
}
