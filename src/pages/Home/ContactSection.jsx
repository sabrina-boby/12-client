const ContactSection = () => (
  <section className="py-16 bg-red-50">
    <div className="container mx-auto max-w-3xl">
      <h2 className="text-3xl font-semibold text-center mb-8">Contact Us</h2>

      <form className="grid gap-6">
        <input type="text" placeholder="Name" className="input input-bordered w-full" required />
        <input type="email" placeholder="Email" className="input input-bordered w-full" required />
        <textarea rows="4" placeholder="Message" className="textarea textarea-bordered w-full" required />

        <button type="submit" className="btn btn-primary w-full">Send Message</button>
      </form>

      <p className="text-center mt-6">
        Or call us at <a href="tel:+8801XXXXXXXXX" className="font-medium underline">+880 1X XXXX XXXX</a>
      </p>
    </div>
  </section>
);

export default ContactSection;
