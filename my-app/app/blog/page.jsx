import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'

export default function Blog() {
  const postsDir = path.join(process.cwd(), 'posts')
  const files = fs.readdirSync(postsDir)
  console.log("files are: " , files)
  
  const posts = files.map(filename => {
    const fileContent = fs.readFileSync(path.join(postsDir, filename), 'utf8')
    const { data } = matter(fileContent)
    return {
      slug: filename.replace('.md', ''),
      title: data.title,
      date: data.date
    }
  })
  console.log(posts)

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      {posts.map(post => (
        <div key={post.slug} className="border-b py-4">
          <Link href={`/blog/${post.slug}`} className="text-2xl hover:underline">
            {post.title}
          </Link>
          <p className="text-gray-400">{post.date?.toString()}</p>
        </div>
      ))}
    </div>
  )
}