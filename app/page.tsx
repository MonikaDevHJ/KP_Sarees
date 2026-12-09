import About from "./component/About"
import Services from "./component/Services"
import Contact from "./component/Contact";
import Reviews from "./component/Reviews";
import OurWork from "./component/OurWork";

export default function Home() {
  return (
   <div>
    <About/>
    <Services/>
    <OurWork/>
    <Contact/>
    <Reviews/>
   </div>
  );
}
