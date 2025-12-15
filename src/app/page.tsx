import Image from "next/image";
import Productivi from "./ui/productivi";
import Userssay from "./ui/userssay";
import Robust from "./ui/robust";
import Section from "./ui/section";
import Unleash from "./ui/unleash";


export default function Home() {
  return (
    <div>
     <Productivi />
     <Userssay />
     <Robust />
     <Section />
     <Unleash />
    </div>
  );
}
