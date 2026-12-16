
import { Home, User, Contact, ShoppingBag } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="bg-blue-950 text-white px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          LearnHub
        </h1>

        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 hover:text-blue-300">
            <Home size={18} />
            Home
          </a>

          <a href="#" className="flex items-center gap-2 hover:text-blue-300">
            <User size={18} />
            Profile
          </a>

          <a href="#" className="flex items-center gap-2 hover:text-blue-300">
            <Contact size={18} />
            Contacts
          </a>

          <ShoppingBag size={22} />
        </div>
      </div>
    </nav>
  )
}
