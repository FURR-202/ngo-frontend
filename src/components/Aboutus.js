import css from "./Aboutus.module.css";
const Aboutus = () => {
  return (
    <section className={css.section1}>
      <div className={css.img}></div>
      <div className={`${css.innerSection1}`}>
        <h1>We work together to make lives brighter.</h1>
        <p>
          Our journey started with a vision to bring positive change to society
          by empowering underprivileged communities. Rooted in compassion and
          equality, we strive to create opportunities in education, health, and
          sustainability.
        </p>
        <p>
          At NGO Bliss, we believe that change is not just about providing help,
          but about creating lasting impact. Our dedicated team, driven by
          empathy and commitment, works tirelessly to bring hope, dignity, and
          opportunities to those who need it most. Every initiative we undertake
          is a step toward building a better tomorrow for all.
        </p>
        <div className={`${css.moreAboutBtn}`}>More About Us</div>
      </div>
    </section>
  );
};
export default Aboutus;
