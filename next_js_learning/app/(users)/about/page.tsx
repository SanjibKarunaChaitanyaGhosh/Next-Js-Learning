import style from "./about.module.css"

const About = async () => {
    return (
      <h1 className={`${style["about-heading"]} ${style.hello}`}>
        This is About Us Page
      </h1>
    );
}

export default About;