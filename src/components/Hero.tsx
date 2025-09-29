
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, MessageCircle, CheckCircle, Clock, Leaf } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import { trackCTA } from "@/lib/analytics";
import { Link } from "react-router-dom";
import HomeServices from "./HomeServices";

const Hero = () => {
  const { phone, facebookUrl } = useBusiness();

  const handlePhoneClick = () => {
    trackCTA('phone', 'hero');
    window.open(`tel:${phone}`, '_self');
  };

  const handleFacebookClick = () => {
    trackCTA('messenger', 'hero');
    window.open(facebookUrl, '_blank');
  };

  return (
    <>
      <section 
        className="relative min-h-screen flex items-center justify-start bg-white"
      >
        <div className="container mx-auto max-w-7xl px-4 py-8 mt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.7 }}
              className="text-4xl md:text-5xl lg:text-6xl font-thicccboi font-bold !text-black mb-4 leading-tight"
            >
              <span className="bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] bg-clip-text text-transparent font-bold">Dave's</span> carpet & upholstery cleaning service
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, amount: 0.7 }}
              className="text-base md:text-lg !text-black mb-6 font-inter max-w-lg"
            >
              Professional carpet and upholstery cleaning services for homes and businesses in Ayr. Expert stain removal, pet odor treatment, and deep sanitization.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true, amount: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button 
                onClick={handleFacebookClick}
                className="bg-[#0084ff] hover:bg-[#0066cc] text-white font-inter font-medium text-base px-6 py-8 rounded-full shadow-lg"
              >
                <img src="/facebook-messenger-white-logo-svgrepo-com.svg" alt="Messenger" className="w-6 h-6 mr-2" />
                Facebook Messenger
              </Button>
              <button 
                onClick={handlePhoneClick}
                className="flex items-center space-x-4 hover:opacity-80 transition-opacity"
              >
                <div className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    Call Us Now
                  </div>
                  <div className="text-xl font-bold text-blue-600">
                    {phone}
                  </div>
                </div>
              </button>
            </motion.div>
            </div>
            
            {/* Hero Image */}
            <div className="flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: true, amount: 0.7 }}
                className="relative"
              >
                <img
                  src="/guy hoover.png"
                  alt="Professional cleaning services"
                  className="w-full max-w-lg h-auto"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>


      {/* How it Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image Collage */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <img
                  src="/stair.png"
                  alt="Professional cleaning process - stairs"
                  className="w-full max-w-[70%] h-auto rounded-lg"
                />
                <img
                  src="/floor.png"
                  alt="Professional cleaning process - floor"
                  className="absolute bottom-8 right-8 w-40 sm:w-56 md:w-64 h-auto rounded-lg"
                />
              </div>
            </div>

            {/* Right Side - Steps */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-thicccboi">
                  How it <span className="bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] bg-clip-text text-transparent font-bold">works</span>
                </h2>
                
                <div className="space-y-8">
                  {/* Step 1 */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#3b82f6] rounded-full flex items-center justify-center text-white font-bold text-lg">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thicccboi">Get Your Free Quote</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Contact us via phone, WhatsApp, or Facebook Messenger for a free, no-obligation quote for your carpet and upholstery cleaning needs.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#3b82f6] rounded-full flex items-center justify-center text-white font-bold text-lg">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thicccboi">Schedule Your Service</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Choose a convenient time that works for you. We offer flexible scheduling and can work around your busy lifestyle.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#3b82f6] rounded-full flex items-center justify-center text-white font-bold text-lg">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thicccboi">Enjoy Your Fresh Carpets & Upholstery</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Our professional team arrives on time with industrial-grade equipment to deliver deep cleaning results that restore your carpets and furniture.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <Button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#3b82f6] hover:bg-[#1d4ed8] text-white px-8 py-3 text-lg rounded-full"
                  >
                    Get Started Today
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <HomeServices />
    </>
  );
};

export default Hero;










