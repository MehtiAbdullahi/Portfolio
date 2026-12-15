import { Link } from "react-router-dom";
import Footer from "../../Components/Footer/Footer";
import Navbar from "../../Components/Navbar/Navbar";
import Styles from "./Landing.module.css";
import Hero from "../../Components/Hero/Hero";
import Services from "../../Components/Services/Services";
import Aboutme from "../../Components/Aboutme/Aboutme.jsx";
import Portfolio from "../../Components/Portfolio/Portfolio";
import ContactUs from "../../Components/ContactUs/ContactUs";
import Background from "../../Components/Animation/Background/Background.jsx";
import HelpWidget from "../../Components/Help/Help.jsx";

function Landing() {
  return (
    <>
      <HelpWidget
        FAQ={[
          {
            q: "مهم — لطفاً مطالعه کنید",
            a: "این پروژه فعلا نمایشی هستش و بعضی از قابلیت ها کامل یا در دسترس نیستن!",
          },
          {
            q: "دلیل لود نشدن نمونه کار ها چیست؟",
            a: "اگه براتون پروژه ها نمایش داده نمیشن از VPN استفاده کنید",
          },
          {
            q: "قابلیت های فعلی این پروژه چیست؟",
            a: ".1 ثبت نام و ورود\n.2 نمایش نمونه کار ها\n .3 دو زبانه بودن به صورت فارسی و اینگلیسی\n More features coming soon...",
          },
        ]}
      />

      <Background />

      <header className={Styles.header}>
        <Navbar />
      </header>

      <main className={Styles.main}>
        <section className={Styles.hero} id="home">
          <Hero />
        </section>
        <section className={Styles.services} id="services">
          <Services />
        </section>
        <section className={Styles.about} id="aboutme">
          <Aboutme />
        </section>
        <section className={Styles.portfolio} id="portfolio">
          <Portfolio />
        </section>
        <section className={Styles.contactUs} id="contactUs">
          <ContactUs />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Landing;
