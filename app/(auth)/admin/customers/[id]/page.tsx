import { CustomerDetail } from '@/components/admin/CustomerDetail'

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  return <CustomerDetail id={params.id} />
}
