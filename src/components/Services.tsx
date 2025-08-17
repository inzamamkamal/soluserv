const Services = () => {
  const services = [
    {
      icon: 'fas fa-code',
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications.'
    },
    {
      icon: 'fas fa-globe',
      title: 'Web Development',
      description: 'Responsive and modern web applications.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Digital Marketing',
      description: 'SEO, social media, and online marketing strategies.'
    }
  ]

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive solutions to elevate your digital presence</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="card p-8 text-center group hover:shadow-lg"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="text-4xl text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                <i className={service.icon}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
