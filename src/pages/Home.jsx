

import HeroBanner from "../components/home/HeroBanner";
import FeaturedProducts from "../components/products/FeaturedProducts";

function Home() {
    return (
        <main className="min-h-screen w-full bg-[#f5f5f5]">
      

            <div className="mx-auto w-full">
                <HeroBanner />
                <FeaturedProducts />
            </div>
        </main>
    );
}

export default Home;
