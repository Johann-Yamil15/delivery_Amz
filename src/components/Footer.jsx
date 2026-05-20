import {
  FaGithub,
  FaYoutube,
  FaLinkedin,
  FaNpm,
  FaChrome,
  FaPaypal,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white mt-5 py-4">
      <div className="container">
        <div className="row align-items-center">
          {/* Texto del Footer */}
          <div className="col-12 col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">
              &copy; 2024{" "}
              
                Johann,Adan,Hector
              {" "}
              || Todos los derechos reservados.
            </p>
          </div>
          {/* Íconos Sociales */}
          <div className="col-12 col-md-6 text-center text-md-end">
            
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
