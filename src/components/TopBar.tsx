const TopBar = () => {
  return (
    <div className="bg-dark py-2 hidden md:flex">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center text-gray-300">
              <i className="fas fa-map-marker-alt mr-2 text-blue-400"></i>
              Exhibition Road, Patna, Bihar 800001
            </div>
            <div className="flex items-center text-gray-300">
              <i className="fas fa-envelope mr-2 text-blue-400"></i>
              info@soluserv.in
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
