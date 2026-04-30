export default function VerticalPage({ params }: { params: { vertical: string } }) {
  return (
    <div className="pt-32 px-6 max-w-4xl mx-auto text-center min-h-screen">
      <h1 className="text-4xl font-black text-white mb-4 capitalize">
        {params.vertical.replace(/-/g, ' ')}
      </h1>
      <p className="text-text-secondary">Detailed use case page — coming soon.</p>
    </div>
  )
}
