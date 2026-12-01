
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* About Hero Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Who We Are
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            About SPORA
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-500">
            SPORA brings together quality products, thoughtful design, and a
            convenient shopping experience — all in one place.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex rounded-full bg-neutral-950 px-8 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-700"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-neutral-50 px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Our Story
            </p>

            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
              More Than Just Shopping
            </h2>

            <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-600">
              SPORA was created to make online shopping simple, convenient, and
              enjoyable. We bring together carefully selected products across
              different categories, helping customers find what they need in one place.
            </p>
          </div>

          {/* Our Story Image */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/OurStory.png"
              alt="SPORA shopping experience"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="rounded-2xl bg-neutral-50 p-8">
              <h3 className="text-2xl font-semibold text-neutral-900">
                Our Mission
              </h3>

              <p className="mt-4 text-base leading-7 text-neutral-600">
                Our mission is to make quality products accessible through a
                simple, convenient, and reliable online shopping experience.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-2xl bg-neutral-50 p-8">
              <h3 className="text-2xl font-semibold text-neutral-900">
                Our Vision
              </h3>

              <p className="mt-4 text-base leading-7 text-neutral-600">
                Our vision is to build a trusted shopping destination where
                customers can discover products they love with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SPORA Section */}
      <section className="bg-neutral-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
              Why Shop With SPORA?
            </h2>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* Card 1 */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-neutral-900">
                Quality Products
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                Discover carefully selected products designed to meet your
                everyday needs.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-neutral-900">
                Easy Shopping
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                Enjoy a simple and convenient shopping experience from
                browsing to checkout.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-neutral-900">
                Customer Focus
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                We aim to make every shopping experience smooth, reliable,
                and satisfying.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;
