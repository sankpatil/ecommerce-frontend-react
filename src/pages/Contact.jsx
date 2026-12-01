
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    console.log("Contact Form Data:", formData);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Get In Touch
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
            Let's Talk.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-600">
            Have a question, need assistance, or want to know more about SPORA?
            We're here to help.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="w-full bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-950">
              How Can We Help?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
              Choose the right way to get in touch with our team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-neutral-950">
                Customer Support
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Need help with an order or product? Our support team is here
                to assist you.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-neutral-950">
                Email Support
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Have a question? Send us a message using the contact form below.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-neutral-950">
                Business Enquiries
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Interested in working with SPORA? We'd love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-950">
              Send Us a Message
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
              Fill out the form below and let us know how we can help.
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Full Name and Email */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium text-neutral-800"
                  >
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-neutral-800"
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email address"
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-neutral-800"
                >
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Enter message subject"
                  className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-neutral-800"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-lg border border-neutral-300 px-4 py-3 text-sm leading-6 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="rounded-lg bg-neutral-950 px-8 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
                >
                  Send Message
                </button>
              </div>

              {/* Success Message */}
              {submitted && (
                <p className="rounded-lg bg-neutral-100 p-4 text-sm text-neutral-700">
                  Form validated successfully! Backend integration is still
                  required to deliver your message.
                </p>
              )}

            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
