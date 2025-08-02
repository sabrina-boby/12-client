import { Link } from "react-router-dom";

const Banner = () => (
  <section className="bg-[url('/banner-bg.jpg')] bg-cover bg-center text-white py-24">
    <div className="container mx-auto text-center space-y-6 px-2">
      <h1 className="text-4xl md:text-5xl font-bold">Give Blood, Save Lives</h1>

      <div className="space-x-4">
        <Link to="/registration" className="btn btn-primary">Join as a Donor</Link>
        <Link to="/search" className="btn btn-secondary">Search Donors</Link>
      </div>
    </div>
  </section>
);

export default Banner;
