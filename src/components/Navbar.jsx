 import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Code2 } from "lucide-react";




function Navbar() {
  const [count, setCount] = useState(0)
  const navItems = [
  { name: "Home", to: "home" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Contact", to: "contact" },
];


  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
     


  
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
              <Code2 className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold font-display tracking-tight text-white">
              Ranjith<span className="text-accent">.dev</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                className="text-muted-foreground hover:text-accent font-medium cursor-pointer transition-colors"
                activeClass="text-white !font-bold"
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="contact"
              smooth={true}
              offset={-100}
              duration={500}
              className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold transition-all cursor-pointer"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-xl border-b border-white/10 overflow-hidden">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-lg font-medium text-muted-foreground hover:text-accent hover:bg-white/5 rounded-xl cursor-pointer"
                activeClass="text-white bg-white/5"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  

      
      
    </>
  )
}

export default Navbar
