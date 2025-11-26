import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>Bonjour, je suis Said Mohamed</h1>
            <p>Développeur passionné par la création d'applications web modernes et innovantes.</p>
            <a href="/projects" className={styles.cta}>Voir mes projets</a>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/profil.jpg"
              alt="Said Mohamed"
              width={300}
              height={300}
              className={styles.profileImg}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
