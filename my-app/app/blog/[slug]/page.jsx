import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
export default async function BlogPost({ params }) {
  const {slug} = await params
  const filePath = path.join(process.cwd(), 'posts', `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, 'utf8')
  const {data, content} = matter(fileContent);
  const {title, date} = data;

  return(
    <div>
      <h1>{title}</h1>
      <h2>{content}</h2>
    </div>
  )

  // read the file: posts/${slug}.md
  // parse with matter
  // display title and content
}