export default function About() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">My Story</h2>
        <p>I’m a passionate developer with a love for building impactful projects.</p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc pl-6">
          <li>JavaScript, React, Next.js</li>
          <li>Node.js, MongoDB</li>
          <li>Tailwind CSS</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2">Resume</h2>
        <a href="/resume.pdf" download className="text-blue-500">Download Resume</a>
      </section>
    </div>
  );
}