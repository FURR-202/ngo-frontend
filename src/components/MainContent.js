import css from "./MainContent.module.css";
import { Link } from "react-router-dom";
const MainContent = () => {
  return (
    <main>
      <section className={css.section1}>
        <h1>Together We Can</h1>
        <h1>Make a Difference</h1>
        <p>join us in helping communities thrive</p>
        <div>
          <button className={`kgbtn ${css.btn1}`}>Donate Now</button>
          <Link to="/form" style={{textDecoration:"none"}} ><button className={`kgbtn ${css.btn2}`}>Join as Volunteer</button></Link>
        </div>
      </section>
      <section className={css.section2}>
        <h1>Our Mission</h1>
        <p>
          We aim to provide education, healthcare, and basic needs to
          underprivileged communities. Together, we can build a better future.{" "}
        </p>
        <div className={css.innerSection2}>
          <div className={css.box}>
            <h1>500+</h1>
            <h3>Volunteers</h3>
          </div>
          <div className={css.box}>
            <h1>2000+</h1>
            <h3>Lives impacted</h3>
          </div>
        </div>
      </section>
    </main>
  );
};
export default MainContent;
