import NavbarComponent from "../../components/NavbarComponent";
import FooterComponent from "../../components/FooterComponent";



export default function SiteLayout({ children }) {
  return (
    <>
      <NavbarComponent/>
      <main className="flex-1">{children}</main>
      <FooterComponent/>
    </>
  );
}
