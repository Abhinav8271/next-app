
import Link from 'next/link'
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-5xl font-bold">Abhinav Gautam</h1>
      <h2 className="text-xl mt-4">These are my skills:</h2>
      <div className="flex flex-col gap-2 p-2">
        <p className='text-xl'>HTML</p>
        <p className='text-xl'>CSS</p>
        <p className='text-xl'>JAVASCRIPT</p>
        <p className='text-xl'>REACT</p>
        <p className='text-xl'>EXPRESS</p>
        <p className='text-xl'>MONGODB</p>
        <p className='text-xl'>GITHUB</p>
      </div>
      <div className="flex gap-4 mt-2">
        <Link href="/projects" className='text-xl bg-black text-white px-2 py-3 rounded-lg  hover:bg-gray-800'>Projects</Link>
        <Link href="/blog" className='text-xl bg-black text-white px-2 py-3 rounded-lg  hover:bg-gray-800'>Blog</Link>
      </div>
    </main>
  )
}
