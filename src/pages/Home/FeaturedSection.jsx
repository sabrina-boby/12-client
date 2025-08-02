const features = [
  { img: "/assets/1142143.png", title: "Fast Matching", desc: "Find nearby donors in seconds" },
  { img: "/assets/3787061.png", title: "Secure", desc: "Verified users & encrypted data" },
  { img: "/assets/7686524.png", title: "Community", desc: "Thousands of active donors" },
];

const FeaturedSection = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-10">Why BloodConnect?</h2>
      <div className="grid gap-10 sm:grid-cols-3">
        {features.map(f => (
          <div key={f.title} className="p-6 bg-white rounded-2xl shadow">
            <img src={f.img} alt="" className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-xl font-medium mb-2">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedSection;
