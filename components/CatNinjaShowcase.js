import styles from '../styles/CatNinjaShowcase.module.css';

export default function CatNinjaShowcase() {
  return (
    <div className={styles.stage}>
      <div className={styles.arenaGlow} />
      <div className={styles.smoke} />
      <div className={styles.stars}>
        {Array.from({ length: 30 }).map((_, index) => (
          <span key={index} className={styles.star} style={{ '--offset': index }} />
        ))}
      </div>
      <div className={styles.catWrapper}>
        <div className={`${styles.cat} ${styles.poseOne}`}>
          <div className={styles.head}>
            <div className={styles.earLeft} />
            <div className={styles.earRight} />
            <div className={styles.eyeLeft} />
            <div className={styles.eyeRight} />
            <div className={styles.mask} />
            <div className={styles.whiskersLeft} />
            <div className={styles.whiskersRight} />
          </div>
          <div className={styles.body}>
            <div className={styles.belt}>
              <span />
            </div>
          </div>
          <div className={styles.pawFront} />
          <div className={styles.pawBack} />
          <div className={styles.tail} />
          <div className={styles.sword} />
        </div>
      </div>
      <div className={styles.caption}>Белый кот-нудзя в танце</div>
    </div>
  );
}
