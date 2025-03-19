import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#1a237e] mt-10 py-8 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center">
              <svg className="h-8 w-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8"></circle>
              </svg>
              <h2 className="ml-2 text-2xl font-bold font-['Space_Grotesk'] text-white">SolarEdu</h2>
            </div>
            <p className="mt-2 text-sm text-gray-300 max-w-md">
              Interactive educational resources for students to learn about our solar system and the wonders of space exploration.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-3">Explore</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/planets/mercury"><a className="text-gray-300 hover:text-white transition">Mercury</a></Link></li>
                <li><Link href="/planets/venus"><a className="text-gray-300 hover:text-white transition">Venus</a></Link></li>
                <li><Link href="/planets/earth"><a className="text-gray-300 hover:text-white transition">Earth</a></Link></li>
                <li><Link href="/planets/mars"><a className="text-gray-300 hover:text-white transition">Mars</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">More Planets</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/planets/jupiter"><a className="text-gray-300 hover:text-white transition">Jupiter</a></Link></li>
                <li><Link href="/planets/saturn"><a className="text-gray-300 hover:text-white transition">Saturn</a></Link></li>
                <li><Link href="/planets/uranus"><a className="text-gray-300 hover:text-white transition">Uranus</a></Link></li>
                <li><Link href="/planets/neptune"><a className="text-gray-300 hover:text-white transition">Neptune</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">About</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-300 hover:text-white transition">Our Mission</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition">Terms of Use</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-700 text-sm text-gray-400 text-center">
          <p>© {new Date().getFullYear()} SolarEdu. All educational content is provided for learning purposes.</p>
          <p className="mt-1">Data sources: NASA, ESA, and other space agencies.</p>
        </div>
      </div>
    </footer>
  );
}
