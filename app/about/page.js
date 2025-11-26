import styles from './about.module.css';

export default function About() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>À propos de moi</h1>
        <p>Je suis Said Mohamed, un développeur web passionné avec une expérience en React, Next.js, et autres technologies modernes.</p>
        <h2>Compétences</h2>
        <ul>
          <li>JavaScript / TypeScript</li>
          <li>React / Next.js</li>
          <li>Node.js</li>
          <li>CSS / HTML</li>
        </ul>
      </main>
    </div>
  );
}