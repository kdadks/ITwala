import { NextPage } from 'next';
import SEOHead from '@/components/seo/SEOHead';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaLightbulb, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const ProductStrategy: NextPage = () => {
  return (
    <>
      <SEOHead
        title="Product Strategy | ITWala"
        description="Align your product vision, roadmap and architecture with market demand and measurable commercial objectives."
        keywords="product strategy, product roadmap, MVP planning, technology product advisory"
        canonicalUrl="https://it-wala.com/services/product-strategy"
      />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white py-20">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-primary-500/40 to-transparent hidden lg:block" />
          <div className="relative container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-accent-50 flex items-center justify-center text-accent-500 shrink-0">
                  <FaLightbulb className="w-5 h-5" />
                </div>
                <div className="h-px w-10 bg-primary-500 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-500">Consulting Services</span>
              </div>
              <h1 className="font-serif text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.06] text-gray-900 mb-5">
                Product{' '}
                <span className="text-gradient">Strategy</span>
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[3px] h-9 bg-accent-500 rounded-full shrink-0" />
                <p className="text-[1.05rem] text-gray-600 font-medium leading-snug">
                  Strategic planning &amp; roadmap development
                  <span className="text-gray-400 font-normal"> · align vision with market demands</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/services/technology-health-check">
                  <span className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white h-12 px-7 rounded-lg font-semibold text-sm shadow-md shadow-primary-500/20 transition-all duration-200">
                    Start with a Technology Health Check
                  </span>
                </Link>
                <Link href="/book-consultation">
                  <span className="inline-flex items-center gap-1.5 h-12 px-5 rounded-lg border border-gray-300 bg-white text-gray-800 hover:border-primary-400 hover:text-primary-700 text-sm font-semibold transition-all duration-200">
                    Book a 30-minute scoping call
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Offer</h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Our product strategy consulting helps you define a clear vision, identify market opportunities, and create actionable roadmaps that drive sustainable growth and competitive advantage.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <FaCheckCircle className="w-6 h-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Market Research & Analysis</h3>
                        <p className="text-gray-600">Comprehensive market analysis to understand customer needs, competitive landscape, and market opportunities.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <FaCheckCircle className="w-6 h-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Product Roadmap Development</h3>
                        <p className="text-gray-600">Strategic roadmaps that align product development with business goals and market demands.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <FaCheckCircle className="w-6 h-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Competitive Analysis</h3>
                        <p className="text-gray-600">In-depth analysis of competitors to identify differentiation opportunities and market positioning.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <FaCheckCircle className="w-6 h-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Go-to-Market Strategy</h3>
                        <p className="text-gray-600">Comprehensive launch strategies to maximize product adoption and market penetration.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <FaCheckCircle className="w-6 h-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Product-Market Fit Assessment</h3>
                        <p className="text-gray-600">Evaluation and optimization of product-market fit to ensure sustainable growth.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-gray-50 rounded-2xl p-8"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Product Strategy Service?</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">10+ years of product strategy experience</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Proven track record across multiple industries</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Data-driven approach to strategy development</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">Collaborative methodology with your team</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Typical Engagement Timeline</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Discovery & Research</span>
                        <span className="text-gray-900 font-medium">2-3 weeks</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Strategy Development</span>
                        <span className="text-gray-900 font-medium">3-4 weeks</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Roadmap Creation</span>
                        <span className="text-gray-900 font-medium">2-3 weeks</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Implementation Planning</span>
                        <span className="text-gray-900 font-medium">1-2 weeks</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    Get Started with Product Strategy
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Define Your Product Strategy?</h2>
              <p className="text-lg text-gray-600 mb-8">
                {"Let's work together to create a winning product strategy that drives growth and market success."}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/services/technology-health-check">
                  <div className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-full transition-colors">
                    Start with a Technology Health Check
                  </div>
                </Link>
                <Link href="/book-consultation">
                  <div className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold py-3 px-8 rounded-full transition-colors">
                    Book a 30-minute scoping call
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ProductStrategy;