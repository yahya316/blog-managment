import connectDB from '@/lib/db';
import Project from '@/models/Project';

export default async function Portfolio() {
  await connectDB();
  const projects = await Project.find({ status: 'approved' }).populate('authorId', 'name');

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <a key={project._id} href={`/portfolio/${project.slug}`} className="border p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p>{project.description.slice(0, 100)}...</p>
            <p className="text-sm text-gray-600">By: {project.authorId.name}</p>
          </a>
        ))}
      </div>
    </div>
  );
}