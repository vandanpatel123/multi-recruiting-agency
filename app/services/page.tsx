import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Clock, Users, Award } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Data Analysis",
    description:
      "Master data visualization, statistical analysis, and business intelligence tools to make data-driven decisions.",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    skills: ["Excel Advanced", "SQL", "Tableau", "Power BI", "Python for Data Analysis", "Statistics"],
    jobRoles: ["Data Analyst", "Business Analyst", "Reporting Analyst", "BI Developer"],
    salary: "$60,000 - $85,000",
    icon: "📊",
    features: [
      "Hands-on projects with real datasets",
      "Industry-standard tools training",
      "Portfolio development",
      "Interview preparation",
      "Job placement assistance",
    ],
  },
  {
    title: "Data Science",
    description:
      "Learn machine learning, predictive modeling, and advanced analytics to solve complex business problems.",
    duration: "16 weeks",
    level: "Intermediate to Advanced",
    skills: ["Python", "R", "Machine Learning", "Deep Learning", "Statistics", "Big Data", "TensorFlow"],
    jobRoles: ["Data Scientist", "ML Engineer", "Research Scientist", "Analytics Consultant"],
    salary: "$80,000 - $120,000",
    icon: "🔬",
    features: [
      "End-to-end ML project experience",
      "Advanced statistical modeling",
      "Big data technologies",
      "Research methodology",
      "Industry mentorship",
    ],
  },
  {
    title: "Cybersecurity",
    description:
      "Protect organizations from digital threats and security vulnerabilities with comprehensive security training.",
    duration: "14 weeks",
    level: "Beginner to Advanced",
    skills: [
      "Network Security",
      "Ethical Hacking",
      "Risk Assessment",
      "Compliance",
      "Incident Response",
      "Penetration Testing",
    ],
    jobRoles: ["Security Analyst", "Cybersecurity Specialist", "Penetration Tester", "Security Consultant"],
    salary: "$70,000 - $110,000",
    icon: "🛡️",
    features: [
      "Hands-on lab environments",
      "Industry certifications prep",
      "Real-world threat scenarios",
      "Security tools mastery",
      "Compliance frameworks",
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Build intelligent systems and automated solutions using cutting-edge AI technologies.",
    duration: "18 weeks",
    level: "Intermediate to Advanced",
    skills: ["TensorFlow", "PyTorch", "Deep Learning", "NLP", "Computer Vision", "Neural Networks", "AI Ethics"],
    jobRoles: ["AI Engineer", "ML Engineer", "AI Researcher", "Computer Vision Engineer"],
    salary: "$90,000 - $140,000",
    icon: "🤖",
    features: [
      "Advanced neural network architectures",
      "Computer vision projects",
      "Natural language processing",
      "AI model deployment",
      "Research paper implementation",
    ],
  },
  {
    title: "Frontend Development",
    description: "Create engaging user interfaces and web experiences using modern frontend technologies.",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    skills: ["React", "JavaScript", "TypeScript", "HTML/CSS", "UI/UX Design", "Responsive Design", "Testing"],
    jobRoles: ["Frontend Developer", "React Developer", "UI Developer", "Web Developer"],
    salary: "$65,000 - $95,000",
    icon: "💻",
    features: [
      "Modern React development",
      "Responsive design principles",
      "Performance optimization",
      "Testing methodologies",
      "Portfolio website creation",
    ],
  },
  {
    title: "Backend Development",
    description: "Build robust server-side applications and APIs that power modern web applications.",
    duration: "14 weeks",
    level: "Beginner to Advanced",
    skills: ["Node.js", "Python", "Java", "Databases", "Cloud Services", "API Design", "Microservices"],
    jobRoles: ["Backend Developer", "Full Stack Developer", "API Developer", "Cloud Engineer"],
    salary: "$70,000 - $105,000",
    icon: "⚙️",
    features: [
      "Scalable architecture design",
      "Database optimization",
      "Cloud deployment",
      "API development",
      "System design principles",
    ],
  },
]

export default function ServicesPage() {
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
                <Link href="/services" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Placement Services & Training Programs</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive training and placement support across high-demand IT domains. Get job-ready with
            industry-relevant skills and guaranteed placement assistance.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{service.icon}</div>
                    <div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>{service.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-blue-600" />
                      <span>{service.salary}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Skills You'll Master:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Career Opportunities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.jobRoles.map((role, roleIndex) => (
                        <Badge key={roleIndex} variant="outline">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Program Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link href="/contact">
                      <Button className="w-full">
                        Apply for Placement
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Transform Your Career?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Choose your path and start your journey towards a successful IT career with our expert guidance and
            placement support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline">
                Learn More About Us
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
