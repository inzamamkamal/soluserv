const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Ready to start your project? Contact us today!</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt text-blue-600 mr-4 text-xl"></i>
                <span>Exhibition Road, Patna, Bihar 800001</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-envelope text-blue-600 mr-4 text-xl"></i>
                <span>info@soluserv.in</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone text-blue-600 mr-4 text-xl"></i>
                <span>+91 9876543210</span>
              </div>
            </div>
          </div>
          
          <div data-aos="fade-left">
            <form className="card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
                <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg" />
              </div>
              <input type="text" placeholder="Subject" className="w-full p-3 border rounded-lg mb-6" />
              <textarea placeholder="Your Message" rows={5} className="w-full p-3 border rounded-lg mb-6"></textarea>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
