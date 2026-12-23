
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ProductBanner } from './components/ProductBanner'
import { ProductList } from './components/ProductList'
import { StudentCard } from './components/StudentCard'
import { StudentCard1 } from './components/updatedstudentdata'
import { SkillsProjects } from './components/SkillsProjects'
import StudentListApi from "./components/StudentListApi";

function App() {
  const studentData = {
    name: ' Muzammil',
    email: 'muzammil@example.com',
    department: 'Computer Science',
    rollNumber: 'BSCS-2023-001',
    semester: '7th Semester'
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      <Navbar />

      <main className="flex-grow">

        <ProductBanner />
        {/* <ProductList /> */}

        <section className="py-12 px-8">
          <h2 className="text-3xl font-bold text-blue-950 text-center mb-8">
            Student Information
          </h2>

          <div className="flex justify-center">
            <StudentCard student={studentData} />
            <StudentCard1 student={studentData} />
          </div>
        </section>

        <ProductList />
          <SkillsProjects />

      </main>
       <div>
            <StudentListApi />
        </div>

      <Footer />

    </div>
  )
}

export default App
