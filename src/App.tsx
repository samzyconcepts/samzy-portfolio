import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Design from "./components/Design";
import Stack from "./components/Stack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <main id="main">
                <About />
                <Work />
                <Design />
                <Stack />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;
