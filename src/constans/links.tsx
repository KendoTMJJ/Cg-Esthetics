import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

export const navbarLinks = [
  {
    id: 1,
    title: "Inicio",
    href: "/",
  },
  {
    id: 2,
    title: "Servicios",
    href: "/services",
  },
  {
    id: 3,
    title: "Nosotros",
    href: "/about",
  },
  // {
  //   id: 4,
  //   title: "Contacto",
  //   href: "/contact",
  // },
];

export const socialLinks = [
  {
    id: 1,
    title: "Instagram",
    href: "https://www.instagram.com/cgesthetic11",
    Icon: <FaInstagram />,
  },
  {
    id: 2,
    title: "Facebook",
    href: "https://www.facebook.com/estetik.cala?rdid=Zde6erZ13yl6dzeP&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DKcdTfGF2%2F#",
    Icon: <FaFacebook />,
  },
];
