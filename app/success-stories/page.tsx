import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const successStories = [
  {
    name: "Ananya S.",
    role: "Security Analyst",
    company: "TechCorp",
    domain: "Cybersecurity",
    rating: 5,
    salary: "$75,000",
    timeToPlacement: "2 months",
    text: "Thanks to MultiRecruitment, I landed my dream role in Cybersecurity! Their training was comprehensive and the placement support was exceptional. The hands-on labs and real-world scenarios prepared me perfectly for the interview process.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KHIiZ82KieaIo7ZzQSFSOnug1RzSoc.png",
    previousBackground: "Non-tech background, worked in retail management",
  },
  {
    name: "Rahul M.",
    role: "Data Scientist",
    company: "DataFlow Inc",
    domain: "Data Science",
    rating: 5,
    salary: "$95,000",
    timeToPlacement: "3 months",
    text: "The Data Science program exceeded my expectations. Within 3 months of completion, I secured a position at a leading analytics firm. The mentorship and project-based learning approach made all the difference.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hxLH0fx0qX0jZDDsYMER186Z5bEVwR.png",
    previousBackground: "Mechanical Engineer looking to transition to tech",
  },
  {
    name: "Priya K.",
    role: "Frontend Developer",
    company: "WebSolutions",
    domain: "Frontend Development",
    rating: 4,
    salary: "$70,000",
    timeToPlacement: "1.5 months",
    text: "MultiRecruitment's frontend development track gave me the skills and confidence to transition into tech. The portfolio projects I built during the course directly helped me land my first developer role.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OtFimhC5IQCkFzn3HlrXFD88hEpFxX.png",
    previousBackground: "Graphic Designer transitioning to web development",
  },
  {
    name: "Arjun P.",
    role: "AI Engineer",
    company: "AI Innovations",
    domain: "AI & Machine Learning",
    rating: 5,
    salary: "$110,000",
    timeToPlacement: "2.5 months",
    text: "The AI & ML program was incredibly thorough. From neural networks to computer vision, I gained hands-on experience with cutting-edge technologies. The career support team helped me negotiate a fantastic offer.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Software Developer wanting to specialize in AI",
  },
  {
    name: "Sneha R.",
    role: "Data Analyst",
    company: "Analytics Pro",
    domain: "Data Analysis",
    rating: 5,
    salary: "$65,000",
    timeToPlacement: "1 month",
    text: "I was amazed at how quickly I was able to transition from a non-tech background to landing a data analyst role. The instructors were patient and the curriculum was perfectly structured for beginners.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Marketing professional with no technical background",
  },
  {
    name: "Vikram T.",
    role: "Backend Developer",
    company: "CloudTech",
    domain: "Backend Development",
    rating: 4,
    salary: "$80,000",
    timeToPlacement: "2 months",
    text: "The backend development program covered everything from databases to cloud deployment. The real-world projects and code reviews prepared me well for the technical interviews at top companies.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Recent computer science graduate",
  },
  {
    name: "Kavya M.",
    role: "Cybersecurity Specialist",
    company: "SecureNet",
    domain: "Cybersecurity",
    rating: 5,
    salary: "$85,000",
    timeToPlacement: "2.5 months",
    text: "The cybersecurity track was comprehensive and up-to-date with current threats. The ethical hacking modules were particularly engaging. I now feel confident protecting enterprise systems.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "IT Support looking to specialize in security",
  },
  {
    name: "Aditya L.",
    role: "Full Stack Developer",
    company: "TechStart",
    domain: "Frontend Development",
    rating: 4,
    salary: "$78,000",
    timeToPlacement: "2 months",
    text: "Starting with frontend development, I gained such strong fundamentals that I was able to expand into full-stack development. The mentorship program was invaluable for career guidance.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Freelance web designer",
  },
  {
    name: "Meera S.",
    role: "Machine Learning Engineer",
    company: "DataTech Solutions",
    domain: "AI & Machine Learning",
    rating: 5,
    salary: "$105,000",
    timeToPlacement: "3 months",
    text: "The ML engineering track was challenging but rewarding. Working on real datasets and deploying models to production gave me the practical experience employers were looking for.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Mathematics PhD transitioning to industry",
  },
  {
    name: "Rohan K.",
    role: "Business Intelligence Analyst",
    company: "Corporate Analytics",
    domain: "Data Analysis",
    rating: 4,
    salary: "$72,000",
    timeToPlacement: "1.5 months",
    text: "The focus on business applications of data analysis was perfect for my career goals. I learned not just the technical skills but also how to communicate insights to stakeholders effectively.",
    image: "/placeholder.svg?height=80&width=80",
    previousBackground: "Finance professional looking to work with data",
  },
]

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-bold text-blue-600">MultiRecruitment</h1>
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Home
                </Link>
                <Link href="/services" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Services
                </Link>
                <Link href="/about" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Success Stories</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Real stories from our graduates who have successfully transitioned into rewarding IT careers. Their journeys
            inspire and prove that with the right training and support, anyone can succeed.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">$78K</div>
              <div className="text-gray-600">Average Starting Salary</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">2.1</div>
              <div className="text-gray-600">Average Months to Placement</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">4.8/5</div>
              <div className="text-gray-600">Average Student Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Graduate Success Stories</h2>
            <p className="text-xl text-gray-600">Hear directly from our graduates about their transformation journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Image
                      src={story.image || "/placeholder.svg"}
                      alt={story.name}
                      width={80}
                      height={80}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{story.name}</h3>
                        <Badge variant="secondary">{story.domain}</Badge>
                      </div>
                      <p className="text-blue-600 font-medium">{story.role}</p>
                      <p className="text-gray-600 text-sm">{story.company}</p>
                      <div className="flex items-center gap-1 mt-2">
                        {[...Array(story.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                        {[...Array(5 - story.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-gray-300" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Salary:</span>
                      <span className="text-green-600 font-semibold ml-1">{story.salary}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Placement Time:</span>
                      <span className="text-blue-600 font-semibold ml-1">{story.timeToPlacement}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">Previous Background:</span> {story.previousBackground}
                    </p>
                  </div>

                  <div className="relative">
                    <Quote className="h-6 w-6 text-blue-200 absolute -top-2 -left-1" />
                    <p className="text-gray-700 italic pl-6">"{story.text}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of successful graduates who have transformed their careers with MultiRecruitment. Your success
            story could be next!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
                Start Your Journey
              </button>
            </Link>
            <Link href="/services">
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Explore Programs
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MultiRecruitment</h3>
              <p className="text-gray-400">Empowering IT careers through expert training and placement support.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Data Analysis</li>
                <li>Data Science</li>
                <li>Cybersecurity</li>
                <li>AI & Machine Learning</li>
                <li>Frontend Development</li>
                <li>Backend Development</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@multirecruitment.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Tech Street, IT City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MultiRecruitment. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
