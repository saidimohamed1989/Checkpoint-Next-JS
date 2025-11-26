import Image from 'next/image';
import styles from './projects.module.css';

const projects = [
  {
    id: 1,
    title: 'Application Gestion De Présence',
    description: 'application web pour la gestion des présences de centre de formation.',
    image: '/projet1.webp',
    link: '#'
  },
  {
    id: 2,
    title: 'Movies App',
    description: 'Application Movies Show.',
    image: '/projet2.webp',
    link: '#'
  },
  // Add more projects
];

export default function Projects() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Mes Projets</h1>
        <div className={styles.projectsGrid}>
          {projects.map(project => (
            <div key={project.id} className={styles.projectCard}>
              <Image src={project.image} alt={project.title} width={300} height={200} className={styles.projectImage} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} className={styles.projectLink}>Voir le projet</a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}