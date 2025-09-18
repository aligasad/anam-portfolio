"use client";

import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  GraduationCap,
  Briefcase,
  Code,
  Heart,
  BookOpen,
  ChefHat,
  Languages,
  Send,
  Menu,
  X,
} from "lucide-react";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "education",
        "skills",
        "internships",
        "hobbies",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "internships", label: "Internships" },
    { id: "hobbies", label: "Hobbies" },
    { id: "contact", label: "Contact" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const submittedData = new FormData(form); // ✅ renamed to avoid shadowing

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "8147a359-7f04-4564-9330-a6974b04b66e",
        name: submittedData.get("name"),
        email: submittedData.get("email"),
        message: submittedData.get("message"),
      }),
    });

    const result = await response.json();

    if (result.success) {
      console.log("✅ Success:", result);
      form.reset();
      setFormData({ name: "", email: "", message: "" }); // ✅ clear state too
    } else {
      console.error("❌ Error:", result);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-[#124170]">Anam Afzal</div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-[#26667F] border-b-2 border-[#26667F]"
                      : "text-gray-600 hover:text-[#26667F]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-[#26667F]"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-[#26667F] bg-[#DDF4E7]"
                      : "text-gray-600 hover:text-[#26667F] hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section----------------------------------------------------------------- */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-[#DDF4E7] via-[#67C090]/20 to-[#26667F]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-[#124170] mb-6 text-balance">
                Anam Afzal
              </h1>
              <h2 className="text-xl md:text-2xl text-[#26667F] mb-6 text-balance">
                Biotechnology Student & Research Enthusiast
              </h2>
              <p className="text-lg text-gray-600 mb-8 text-pretty">
                Passionate about research, innovation, and contributing to the
                field of biotechnology
              </p>
              <Button
                className="bg-[#26667F] hover:bg-[#124170] text-white px-8 py-3 text-lg"
                onClick={() => window.open("#", "_blank")}
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-[#67C090] to-[#26667F] p-2">
                  <img
                    src="/professional-portrait-of-a-young-woman-biotechnolo.jpg"
                    alt="Anam Afzal"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section----------------------------------------------------------------- */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6 text-pretty">
                I am a dedicated M.Sc. Biotechnology student at Integral
                University, Lucknow, with a strong passion for research and
                innovation in the field of biotechnology. My academic journey
                has been marked by consistent excellence and a deep commitment
                to understanding the complexities of biological systems.
              </p>
              <p className="text-lg text-gray-600 mb-8 text-pretty">
                Through my research work and internships, I have developed
                expertise in phytochemical analysis, insecticidal bioassays, and
                various laboratory techniques. I am eager to contribute to
                groundbreaking research that can make a positive impact on
                society.
              </p>
            </div>

            <Card className="border-[#67C090]/20 shadow-lg">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-[#26667F]" />
                    <span className="text-gray-700">
                      Lucknow, Uttar Pradesh
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-[#26667F]" />
                    <a
                      href="mailto:syedanam034@gmail.com"
                      className="text-[#26667F] hover:underline"
                    >
                      syedanam034@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-[#26667F]" />
                    <a
                      href="tel:8174036991"
                      className="text-[#26667F] hover:underline"
                    >
                      8174036991
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section----------------------------------------------------------------- */}
      <section id="education" className="py-20 bg-[#DDF4E7]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              Education
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
          </div>

          <div className="space-y-8">
            {[
              {
                degree: "M.Sc. Biotechnology",
                institution: "Integral University, Lucknow",
                period: "2023 – 2025",
                grade: "First Division",
                current: true,
              },
              {
                degree: "B.Sc. ZBC",
                institution: "Completed",
                period: "2023",
                grade: "First Division",
                current: false,
              },
              {
                degree: "12th CBSE",
                institution: "CBSE Board",
                period: "2019",
                grade: "",
                current: false,
              },
              {
                degree: "10th CBSE",
                institution: "CBSE Board",
                period: "2017",
                grade: "",
                current: false,
              },
            ].map((edu, index) => (
              <Card
                key={index}
                className={`border-l-4 ${
                  edu.current ? "border-l-[#67C090]" : "border-l-[#26667F]"
                } shadow-md`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div
                        className={`p-3 rounded-full ${
                          edu.current ? "bg-[#67C090]" : "bg-[#26667F]"
                        }`}
                      >
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-[#124170] mb-1">
                          {edu.degree}
                        </h3>
                        <p className="text-gray-600 mb-1">{edu.institution}</p>
                        {edu.grade && (
                          <Badge
                            variant="secondary"
                            className="bg-[#DDF4E7] text-[#124170]"
                          >
                            {edu.grade}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#26667F] bg-[#DDF4E7] px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section----------------------------------------------------------------- */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              Skills
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-[#67C090]/20 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="h-8 w-8 text-[#26667F]" />
                </div>
                <CardTitle className="text-[#124170]">
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Soxhlet Extraction",
                    "Insecticidal Bioassay",
                    "Phytochemical Analysis",
                    "Laboratory Techniques",
                    "Research Methodology",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-[#DDF4E7] text-[#124170]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#67C090]/20 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-[#26667F]" />
                </div>
                <CardTitle className="text-[#124170]">
                  Software Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Microsoft Office",
                    "Data Analysis",
                    "Research Documentation",
                    "Laboratory Software",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-[#DDF4E7] text-[#124170]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#67C090]/20 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-[#26667F]" />
                </div>
                <CardTitle className="text-[#124170]">Soft Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Research & Analysis",
                    "Problem Solving",
                    "Team Collaboration",
                    "Communication",
                    "Critical Thinking",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-[#DDF4E7] text-[#124170]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Internships Section----------------------------------------------------------------- */}
      <section id="internships" className="py-20 bg-[#DDF4E7]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              Internships & Trainings
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
          </div>

          <div className="space-y-8">
            <Card className="border-l-4 border-l-[#67C090] shadow-lg">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#67C090] rounded-full">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-[#124170] mb-2">
                      Research Internship Project
                    </CardTitle>
                    <CardDescription className="text-lg">
                      Phytochemical Analysis of Ethanolic Leaf Extract of
                      Hibiscus rosa-sinensis and Its Insecticidal Activity
                      against Sitophilus oryzae
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="ml-16">
                  <h4 className="font-semibold text-[#26667F] mb-2">
                    Techniques Used:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="bg-[#26667F] text-white">
                      Soxhlet Extraction
                    </Badge>
                    <Badge className="bg-[#26667F] text-white">
                      Insecticidal Bioassay
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-pretty">
                    Conducted comprehensive research on the insecticidal
                    properties of Hibiscus rosa-sinensis leaf extracts,
                    demonstrating practical applications of phytochemical
                    compounds in pest management.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-[#67C090]/20 shadow-md">
                <CardHeader>
                  <CardTitle className="text-[#124170] flex items-center">
                    <GraduationCap className="mr-2 h-5 w-5 text-[#26667F]" />
                    Career Guidance Seminar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Participated in professional development sessions focused on
                    career planning and industry insights in biotechnology.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#67C090]/20 shadow-md">
                <CardHeader>
                  <CardTitle className="text-[#124170] flex items-center">
                    <Code className="mr-2 h-5 w-5 text-[#26667F]" />
                    Skill-Up Program
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Enhanced technical and professional skills through
                    specialized training programs in biotechnology applications.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section----------------------------------------------------------------- */}
      <section id="hobbies" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              Hobbies & Interests
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-[#67C090]/20 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-6">
                  <ChefHat className="h-10 w-10 text-[#26667F]" />
                </div>
                <h3 className="text-xl font-semibold text-[#124170] mb-4">
                  Cooking
                </h3>
                <p className="text-gray-600 text-pretty">
                  I enjoy experimenting with different cuisines and creating
                  delicious meals. Cooking allows me to be creative and brings
                  joy to sharing meals with family and friends.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#67C090]/20 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="h-10 w-10 text-[#26667F]" />
                </div>
                <h3 className="text-xl font-semibold text-[#124170] mb-4">
                  Reading Books
                </h3>
                <p className="text-gray-600 text-pretty">
                  An avid reader with a passion for both scientific literature
                  and fiction. Reading helps me stay updated with the latest
                  research and provides relaxation and inspiration.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Languages Section */}
          <div className="mt-16">
            <Card className="border-[#67C090]/20 shadow-lg max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#DDF4E7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Languages className="h-8 w-8 text-[#26667F]" />
                </div>
                <CardTitle className="text-[#124170]">Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center space-x-8">
                  <div className="text-center">
                    <div className="text-2xl mb-2">🇮🇳</div>
                    <span className="font-medium text-[#124170]">Hindi</span>
                    <p className="text-sm text-gray-600">Native</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-2">🇺🇸</div>
                    <span className="font-medium text-[#124170]">English</span>
                    <p className="text-sm text-gray-600">Fluent</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section----------------------------------------------------------------- */}
      <section id="contact" className="py-20 bg-[#DDF4E7]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#124170] mb-4">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-[#67C090] mx-auto"></div>
            <p className="text-lg text-gray-600 mt-6 text-pretty">
              I'm always open to discussing research opportunities,
              collaborations, or just having a conversation about biotechnology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="border-[#67C090]/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-[#124170]">
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#DDF4E7] rounded-full flex items-center justify-center">
                      <Mail className="h-6 w-6 text-[#26667F]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#124170]">Email</p>
                      <a
                        href="mailto:syedanam034@gmail.com"
                        className="text-[#26667F] hover:underline"
                      >
                        syedanam034@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#DDF4E7] rounded-full flex items-center justify-center">
                      <Phone className="h-6 w-6 text-[#26667F]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#124170]">Phone</p>
                      <a
                        href="tel:8174036991"
                        className="text-[#26667F] hover:underline"
                      >
                        8174036991
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#DDF4E7] rounded-full flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-[#26667F]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#124170]">Location</p>
                      <p className="text-gray-600">Lucknow, Uttar Pradesh</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-[#67C090]/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-[#124170]">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-card-foreground mb-2"
                    >
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-input border-border focus:ring-2 focus:ring-accent focus:border-accent rounded-lg"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-card-foreground mb-2"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-input border-border focus:ring-2 focus:ring-accent focus:border-accent rounded-lg"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-card-foreground mb-2"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-input border-border focus:ring-2 focus:ring-accent focus:border-accent rounded-lg resize-none"
                      placeholder="Tell me about your project or inquiry..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-accent to-primary hover:opacity-90 text-white font-semibold py-3 rounded-lg shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer------------------------------------------------------------------------- */}
      <footer className="bg-[#124170] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm">© 2025 Anam Afzal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
