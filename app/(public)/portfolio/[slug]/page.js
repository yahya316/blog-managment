import connectDB from '@/lib/db';
import Project from '@/models/Project';
import CommentSection from '@/components/CommentSection';
import LikeButton from '@/components/LikeButton';

export default async function ProjectDetail({ params }) {
  await connectDB();
  const project = await Project.findOne({ slug: params.slug, status: 'approved' }).populate('authorId', 'name');

  if (!project) {
    return <div className="container mx-auto p-4">Project not found</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
      <p className="mb-4">{project.description}</p>
      <p className="mb-4">Tech Stack: {project.techStack.join(', ')}</p>
      {project.githubLink && <a href={project.githubLink} className="text-blue-500">GitHub</a>}
      {project.demoLink && <a href={project.demoLink} className="text-blue-500 ml-4">Demo</a>}
      <div className="my-4">
        <LikeButton type="project" targetId={project._id.toString()} initialLikes={project.likesCount} />
      </div>
      <CommentSection type="project" targetId={project._id.toString()} />
    </div>
  );
}

export async function generateMetadata({ params }) {
  await connectDB();
  const project = await Project.findOne({ slug: params.slug });
  return {
    title: project?.title || 'Project',
    description: project?.description || 'View project details',
  };
}