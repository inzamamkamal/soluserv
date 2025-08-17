const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">About SoluServ</h2>
          <p className="section-subtitle">Your trusted partner in digital transformation since 2024</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h3 className="text-3xl font-bold mb-6">Empowering Businesses Through Digital Innovation</h3>
            <p className="text-gray-600 mb-6">
              Founded in 2024, SoluServ has established itself as a premier provider of digital solutions, 
              dedicated to helping businesses navigate the complexities of the digital world.
            </p>
            <p className="text-gray-600 mb-8">
              We specialize in creating bespoke solutions that not only reflect your brand's identity 
              but also drive measurable business outcomes.
            </p>
            <button className="btn-primary">Learn More</button>
          </div>
          
          <div data-aos="fade-left">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="About SoluServ"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
