import { useEffect, Component } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Story from "./components/Story";
import MenuSection from "./components/MenuSection";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
        return { error };
    }
    render() {
        if (this.state.error) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-ivory text-bark px-6 text-center">
                    <div>
                        <p className="font-display text-4xl mb-3">RESTRO</p>
                        <p className="text-sm text-inkbody">
                            Something interrupted the experience. Please refresh.
                        </p>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function App() {
    useEffect(() => {
        const lenis = new Lenis({
            lerp: 0.16,
            smoothWheel: true,
            autoRaf: true,
        });
        window.__lenis = lenis;
        return () => {
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    return (
        <ErrorBoundary>
            <Navbar />
            <main className="relative">
                <Hero />
                <Marquee />
                <Story />
                <MenuSection />
                <Gallery />
                <Testimonials />
                <Reservation />
            </main>
            <Footer />
            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        borderRadius: "14px",
                        background: "#1E1A17",
                        color: "#FAF7F2",
                    },
                }}
            />
        </ErrorBoundary>
    );
}
