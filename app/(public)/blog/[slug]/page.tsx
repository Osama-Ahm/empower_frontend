export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="pt-32 px-6 max-w-3xl mx-auto min-h-screen">
      <h1 className="text-3xl font-black text-white mb-4">{params.slug.replace(/-/g, ' ')}</h1>
      <p className="text-text-secondary">Blog post content — coming soon.</p>
    </div>
  )
}
