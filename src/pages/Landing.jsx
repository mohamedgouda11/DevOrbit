import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../components/Button'
import { CourseCard } from '../components/CourseCard'
import { fetchFeaturedCourses } from '../services/courseService'
import { testimonials } from '../services/mockData'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
}

export function Landing() {
  const { t } = useTranslation()
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedCourses().then((data) => {
      setFeatured(data)
      setLoading(false)
    })
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(20,184,166,0.25),transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:flex lg:items-center lg:gap-12 lg:py-28 lg:px-8">
          <div className="flex-1">
            <motion.div
              custom={0}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-800 dark:bg-slate-900/80 dark:text-teal-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Learn faster with structured paths
            </motion.div>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Master real-world skills.{' '}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Your career orbit starts here.
              </span>
            </motion.h1>
            <motion.p
              custom={2}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400"
            >
              Project-based courses, expert instructors, and a polished learning experience — inspired
              by leading academies, built as a fast, modern frontend demo.
            </motion.p>
            <motion.div
              custom={3}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link to="/courses">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
                  <Button size="lg" className="gap-2">
                    Explore courses
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.span>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg">
                  Create free account
                </Button>
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-14 flex flex-1 justify-center lg:mt-0"
          >
            <div className="relative h-[320px] w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-teal-400/30 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-emerald-400/20 blur-2xl" />
              <p className="text-sm font-medium text-slate-500">This week</p>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">12,400+</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">minutes watched across cohorts</p>
              <div className="mt-6 space-y-3">
                {[78, 56, 92].map((n, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${n}%` }}
                        transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                        className="h-full rounded-full bg-teal-500"
                      />
                    </div>
                    <span className="text-xs text-slate-500">{n}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Banner Carousel */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="!pb-8"
          >
            <SwiperSlide>
              <div className="relative h-[420px] overflow-hidden rounded-2xl text-white md:h-[520px] md:p-12">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
                <div className="relative z-10 max-w-xl p-8">
                  <h3 className="text-3xl font-bold md:text-4xl">🎓 New Student Special</h3>
                  <p className="mt-3 max-w-lg text-slate-100 text-lg md:text-xl leading-relaxed">
                    Save 50% on your first course today — a limited offer for new learners.
                  </p>
                  <Link to="/register" className="mt-6 inline-block">
                    <Button className="bg-white text-slate-900 hover:bg-slate-100">
                      Start Now
                    </Button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-[420px] overflow-hidden rounded-2xl text-white md:h-[520px] md:p-12">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url(https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
                <div className="relative z-10 max-w-xl p-8">
                  <h3 className="text-3xl font-bold md:text-4xl">🚀 Career Accelerator</h3>
                  <p className="mt-3 max-w-lg text-slate-100 text-lg md:text-xl leading-relaxed">
                    A focused 6-month track to help you land your next role in tech.
                  </p>
                  <Link to="/courses" className="mt-6 inline-block">
                    <Button className="bg-white text-slate-900 hover:bg-slate-100">
                      See Program
                    </Button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-[420px] overflow-hidden rounded-2xl text-white md:h-[520px] md:p-12">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url(https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
                <div className="relative z-10 max-w-xl p-8">
                  <h3 className="text-3xl font-bold md:text-4xl">💼 Free Career Review</h3>
                  <p className="mt-3 max-w-lg text-slate-100 text-lg md:text-xl leading-relaxed">
                    Talk with an expert and get a custom learning roadmap for your goals.
                  </p>
                  <Link to="/about" className="mt-6 inline-block">
                    <Button className="bg-white text-slate-900 hover:bg-slate-100">
                      Book Session
                    </Button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-[420px] overflow-hidden rounded-2xl text-white md:h-[520px] md:p-12">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url(https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80&auto=format&fit=crop)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
                <div className="relative z-10 max-w-xl p-8">
                  <h3 className="text-3xl font-bold md:text-4xl">📚 Learning Paths</h3>
                  <p className="mt-3 max-w-lg text-slate-100 text-lg md:text-xl leading-relaxed">
                    Follow hands-on paths from beginner to pro and build real project experience.
                  </p>
                  <Link to="/courses" className="mt-6 inline-block">
                    <Button className="bg-white text-slate-900 hover:bg-slate-100">
                      Explore Paths
                    </Button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Featured carousel */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t('landing.featuredCourses')}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{t('landing.handPicked')}</p>
        </motion.div>

        {loading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        ) : (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {featured.map((course, index) => (
              <SwiperSlide key={course.id}>
                <CourseCard course={course} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </section>

      {/* About preview */}
      <section className="bg-slate-900/5 py-16 backdrop-blur-sm dark:bg-slate-400/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-2xl"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600 dark:text-teal-400">
                  {t('landing.aboutDevOrbit')}
                </p>
                <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  {t('landing.learnUnique')}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                  {t('landing.supportive')}
                </p>
                <ul className="mt-8 space-y-4 text-slate-700 dark:text-slate-300">
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
                      ✓
                    </span>
                    <span>{t('landing.bullet1')}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
                      ✓
                    </span>
                    <span>{t('landing.bullet2')}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
                      ✓
                    </span>
                    <span>{t('landing.bullet3')}</span>
                  </li>
                </ul>
                <Link to="/about" className="mt-8 inline-flex">
                  <Button className="bg-teal-600 text-white hover:bg-teal-700">
                    {t('landing.learnMore')}
                  </Button>
                </Link>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="h-96 overflow-hidden rounded-3xl bg-slate-100 shadow-xl dark:bg-slate-900"
            >
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80"
                alt="About DevOrbit Academy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
            What learners say
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <figcaption className="font-semibold text-slate-900 dark:text-white">{t.name}</figcaption>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  “{t.text}”
                </blockquote>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
