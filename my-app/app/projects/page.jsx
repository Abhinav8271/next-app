
export default function Projects() {
  const projects = [{
    title: "Expense Tracker",
    description: "A full stack app to track expenses",
    tech: "React, Express, MongoDB",
    github: "https://github.com/Abhinav8271/Expense-tracker"
  }, {
    title: "Blog App",
    description: "A full stack blog app",
    tech: "React, Express, MongoDB",
    github: "https://github.com/Abhinav8271/blog-app"
  }, {
    title: "Chat App",
    description: "A full stack chat app",
    tech: "React, Express, socket.io",
    github: "https://github.com/Abhinav8271/chat-app"
  }]

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8" >Projects Page</h1>
      <div className="grid grid-col-1 gap-6">
        {projects.map((project, index) => {
          return (
            <div key={index} className="border rounded-lg p-6 hover:shadow-lg transition">
              <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
              <p className="text-gray-600 mb-2">{project.description}</p>
              <p className="text-sm text-gray-400 mb-4">{project.tech}</p>
              <a href={project.github} target="_blank" className="text-blue-500 hover:underline">Github</a>
            </div>
          )
        })}
      </div>
    </div>
  )
}