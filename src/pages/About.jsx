import { motion } from 'framer-motion'
import { GraduationCap, Users, BookOpen, Award, Target, Heart } from 'lucide-react'

export function About() {
  const stats = [
    { label: 'Students Enrolled', value: '10,000+', icon: Users },
    { label: 'Courses Available', value: '50+', icon: BookOpen },
    { label: 'Expert Instructors', value: '25+', icon: GraduationCap },
    { label: 'Success Rate', value: '95%', icon: Award },
  ]

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide accessible, high-quality education that empowers individuals to achieve their career goals and contribute meaningfully to the tech industry.'
    },
    {
      icon: Heart,
      title: 'Our Vision',
      description: 'To be the leading online learning platform that bridges the gap between education and industry, creating opportunities for everyone to succeed in tech.'
    },
    {
      icon: Users,
      title: 'Our Community',
      description: 'Building a supportive learning community where students, instructors, and professionals collaborate, share knowledge, and grow together.'
    }
  ]

  const team = [
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      bio: 'Former tech lead at Google with 10+ years in software engineering and education.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    {
      name: 'Marcus Webb',
      role: 'Head of Design',
      bio: 'Award-winning UX designer with experience at Apple and Adobe, passionate about creating intuitive learning experiences.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    {
      name: 'Dr. Amina Okoro',
      role: 'Lead Instructor',
      bio: 'PhD in Computer Science, published researcher, and experienced educator specializing in data science and AI.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
    }
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">
          About DevOrbit Academy
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          We're on a mission to democratize tech education, making it accessible, affordable, and effective
          for everyone who wants to build a career in technology.
        </p>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
      >
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-2xl mb-4">
              <stat.icon className="w-8 h-8 text-teal-600 dark:text-teal-400" />
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Story Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-20"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                Founded in 2020, DevOrbit Academy was born from a simple belief: that quality tech education
                shouldn't be limited to those who can afford expensive bootcamps or have access to top universities.
              </p>
              <p>
                Our founders, having worked at leading tech companies, saw firsthand the talent shortage in the
                industry and the barriers that prevented many talented individuals from entering the field.
              </p>
              <p>
                Today, we serve students from over 120 countries, offering comprehensive courses in web development,
                data science, design, and more. Our hands-on approach ensures that graduates are not just certified,
                but truly job-ready.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-teal-400 to-teal-600 p-8 flex items-center justify-center">
              <GraduationCap className="w-32 h-32 text-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Values Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Our Values
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            The principles that guide everything we do at DevOrbit Academy
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-2xl mb-6">
                <value.icon className="w-8 h-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                {value.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Meet Our Team
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            The passionate educators and innovators behind DevOrbit Academy
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white dark:border-slate-800 shadow-lg"
                />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                {member.name}
              </h3>
              <p className="text-teal-600 dark:text-teal-400 font-medium mb-4">
                {member.role}
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-12 text-white"
      >
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of students who are already learning with us
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/courses"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-teal-600 font-semibold rounded-xl hover:bg-slate-50 transition"
          >
            Browse Courses
          </a>
          <a
            href="/register"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-teal-600 transition"
          >
            Get Started
          </a>
        </div>
      </motion.div>
    </div>
  )
}