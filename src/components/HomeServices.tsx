import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const HomeServices = () => {

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header with House Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Left Side - House Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center lg:justify-start"
          >
            <img
              src="/houseedit.png"
              alt="Professional cleaning services"
              className="w-full max-w-lg h-auto rounded-lg shadow-2xl"
            />
          </motion.div>

          {/* Right Side - Header Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-thicccboi mb-4">
              Our <span className="bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] bg-clip-text text-transparent font-bold">Professional Services</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Expert carpet and upholstery cleaning services for homes and businesses in Ayr.
            </p>
            
            {/* Service Description */}
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Professional carpet and upholstery cleaning for residential properties. Expert stain removal, pet odor treatment, and deep sanitization to restore your home's freshness.
            </p>
            
            {/* Service Features */}
            <ul className="space-y-3 mb-6">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Residential carpet cleaning</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Sofa & upholstery cleaning</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Stain removal specialist</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Pet odor treatment</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <Link to="/contact">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg rounded-full">
              Get a free quote
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeServices; 