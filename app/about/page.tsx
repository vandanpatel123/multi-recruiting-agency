import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Target, Eye, Award, Users, TrendingUp, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const teamMembers = [
  {
    name: "Rovahan sharma",
    role: "Founder & CEO",
    description: "5+ years in IT recruitment and career development. Former tech lead at major corporations.",
    image: "/placeholder.svg?height=120&width=120",
    expertise: ["Leadership", "Strategy", "IT Recruitment"],
  },
  {
    name: "Jeel patil",
    role: "Head of Training",
    description: "Data Science expert with PhD in Computer Science. Published researcher and industry consultant.",
    image: "/placeholder.svg?height=120&width=120",
    expertise: ["Data Science", "AI/ML", "Training"],
  },
  {
    name: "Michael Chen",
    role: "Cybersecurity Lead",
    description: "Certified ethical hacker and security consultant. 12+ years protecting enterprise systems.",
    image: "/placeholder.svg?height=120&width=120",
    expertise: ["Cybersecurity", "Ethical Hacking", "Compliance"],
  },
  {
    name: "Apatila Rodriguez",
    role: "Placement Director",
    description: "HR professional specializing in tech placements. Built relationships with 100+ companies.",
    image: "/placeholder.svg?height=120&width=120",
    expertise: ["HR", "Placements", "Career Counseling"],
  },
]

const achievements = [
  {
    icon: <Users className="h-8 w-8" />,
    title: "500+ Students Placed",
    description: "Successfully placed over 500 students in leading IT companies",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "90% Success Rate",
    description: "Maintaining industry-leading placement success rate",
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: "50+ Partner Companies",
    description: "Strong network of hiring partners across various industries",
  },
  {
    icon: <CheckCircle className="h-8 w-8" />,
    title: "Industry Recognition",
    description: "Recognized as top placement agency by Tech Career Awards 2023",
  },
]

const values = [
  {
    title: "Excellence",
    description: "We strive for excellence in everything we do, from training quality to placement outcomes.",
  },
  {
    title: "Integrity",
    description: "We maintain the highest standards of honesty and transparency in all our interactions.",
  },
  {
    title: "Innovation",
    description: "We continuously update our curriculum and methods to stay ahead of industry trends.",
  },
  {
    title: "Support",
    description: "We provide comprehensive support to our students throughout their career journey.",
  },
]

export default function AboutPage() {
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
                <Link href="/about" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About MultiRecruitment</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Empowering the next generation of IT professionals through comprehensive training, expert mentorship, and
            guaranteed placement support.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Target className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To bridge the gap between academic learning and industry requirements by providing world-class
                  training programs and comprehensive placement support. We are committed to transforming passionate
                  individuals into skilled IT professionals who can thrive in today's competitive technology landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-100">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Eye className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To become the leading placement support company in the IT sector, recognized for our innovative
                  training methodologies, exceptional placement rates, and long-term career success of our graduates. We
                  envision a future where every motivated individual has access to quality IT education and career
                  opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded with a vision to democratize IT education and career opportunities
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                MultiRecruitment was founded in 2020 by a team of industry veterans who recognized the growing gap
                between traditional education and the rapidly evolving IT industry. Having worked in top tech companies
                and witnessed firsthand the challenges faced by new graduates, our founders decided to create a
                comprehensive solution.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                What started as a small training center has now grown into a leading placement support company, having
                successfully placed over 500 students in prestigious IT roles across various domains. Our success is
                built on three pillars: industry-relevant curriculum, expert mentorship, and strong industry
                partnerships.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we continue to evolve our programs based on industry trends and feedback from our hiring
                partners, ensuring that our graduates are always ahead of the curve and ready to make meaningful
                contributions from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600">Milestones that reflect our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-blue-600">{achievement.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Industry experts dedicated to your success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={120}
                    height={120}
                    className="rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {member.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Become part of our growing community of successful IT professionals. Start your transformation journey
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                Explore Programs
              </Button>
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
