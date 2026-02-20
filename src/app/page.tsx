"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Cloud, Database, Diamond, Lightbulb, Shield, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="noiseDiagonalGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Features", id: "features" },
            { name: "Solutions", id: "solutions" },
            { name: "Contact", id: "contact" },
          ]}
          brandName="InDark"
          bottomLeftText="Innovating the Future"
          bottomRightText="hello@indark.com"
        />
      </div>
      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="InDark"
          description="Empowering businesses with cutting-edge IT solutions and unparalleled digital transformation expertise."
          background={{ variant: "downward-rays-animated-grid" }}
          buttons={[
            { text: "Explore Solutions", href: "#solutions" },
            { text: "Contact Us", href: "#contact" },
          ]}
          layoutOrder="default"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-futuristic-dark-themed-it-dashboard-in-1771596496026-9a9020c5.png"
          imageAlt="Futuristic IT dashboard displaying data"
          mediaAnimation="slide-up"
          frameStyle="browser"
        />
      </div>
      <div id="about" data-section="about">
        <TextSplitAbout
          title="About InDark"
          description={[
            "At InDark, we are pioneers in delivering robust and scalable IT solutions that drive growth and efficiency for our clients. Our team of experts is dedicated to innovation and excellence, ensuring you stay ahead in a rapidly evolving digital landscape.",            "We specialize in bespoke software development, cloud infrastructure management, cybersecurity, and data analytics, providing comprehensive services tailored to your unique business needs. Partner with us to transform your vision into reality."]}
          buttons={[{ text: "Learn More", href: "#" }]}
          buttonAnimation="slide-up"
          showBorder={false}
          useInvertedBackground={true}
        />
      </div>
      <div id="features" data-section="features">
        <FeatureHoverPattern
          features={[
            { icon: Zap, title: "Smart Automation", description: "Streamline your operations with intelligent automation tools designed to boost productivity and reduce manual errors." },
            { icon: Shield, title: "Advanced Cybersecurity", description: "Protect your digital assets with our multi-layered security protocols and proactive threat detection systems." },
            { icon: Cloud, title: "Scalable Cloud Solutions", description: "Harness the power of the cloud with flexible, scalable, and secure infrastructure tailored for your business." },
            { icon: Database, title: "Data Analytics & Insights", description: "Turn raw data into actionable intelligence with our advanced analytics services, driving informed decisions." },
          ]}
          animationType="slide-up"
          title="Our Core Solutions"
          description="Discover how InDark's innovative services can transform your business."
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          metrics={[
            { id: "1", value: "99.9%", description: "Uptime Reliability" },
            { id: "2", value: "24/7", description: "Dedicated Support" },
            { id: "3", value: "150+", description: "Successful Projects" },
            { id: "4", value: "98%", description: "Client Satisfaction" },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          title="Impact & Performance"
          description="Our commitment to excellence reflected in key metrics."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          names={[
            "TechWave",            "Innovate Solutions",            "GlobalSync",            "CyberNet Security",            "DataFlow Analytics",            "Quantum Computing Group",            "Nexas Tech"]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-minimalist-logo-for-a-tech-company-nam-1771596537955-aca5861e.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-modern-and-sleek-logo-for-innovate-sol-1771596544951-6966bedf.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-geometric-logo-for-globalsync-incorpor-1771596552987-ae3b612d.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-strong-secure-looking-logo-for-cyberne-1771596559795-3e8b2235.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-dynamic-logo-for-dataflow-analytics-de-1771596566193-1ef771ac.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-sophisticated-logo-for-quantum-computi-1771596574346-f5240500.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-clean-modern-logo-for-nexas-tech-using-1771596581498-d742bcbb.png"
          ]}
          title="Trusted by Leading Innovators"
          description="Our solutions are chosen by top companies across various industries."
          tag="Partners"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>
      <div id="pricing" data-section="pricing">
        <PricingCardThree
          plans={[
            { id: "basic", badge: "Start Smart", badgeIcon: Lightbulb, price: "$99/mo", name: "Starter Package", buttons: [{ text: "Get Started", href: "#" }], features: ["Basic Cloud Hosting", "24/7 Monitoring", "Email Support", "10GB Storage"] },
            { id: "pro", badge: "Most Popular", badgeIcon: Sparkles, price: "$299/mo", name: "Professional Tier", buttons: [{ text: "Choose Plan", href: "#" }], features: ["Advanced Cloud Hosting", "Priority 24/7 Monitoring", "Dedicated Account Manager", "100GB Storage", "Basic Cybersecurity Suite"] },
            { id: "enterprise", badge: "Custom Solutions", badgeIcon: Diamond, price: "Contact Us", name: "Enterprise Grade", buttons: [{ text: "Request Quote", href: "#contact" }], features: ["Custom Cloud Infrastructure", "Premium 24/7 Monitoring", "Dedicated Support Team", "Unlimited Storage", "Comprehensive Cybersecurity"] },
          ]}
          animationType="blur-reveal"
          title="Flexible Pricing Plans"
          description="Find the perfect IT solution to fit your budget and business needs."
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          testimonials={[
            { id: "1", name: "Sarah Johnson", role: "CEO", company: "Global Solutions Inc.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-professional-portrait-of-a-smiling-wom-1771596588921-d65b04ec.png" },
            { id: "2", name: "Michael Chen", role: "CTO", company: "Innovate Labs", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-professional-portrait-of-a-man-michael-1771596596253-9ed30e34.png" },
            { id: "3", name: "Emily Rodriguez", role: "Marketing Director", company: "GrowthCorp", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-vibrant-professional-portrait-of-a-wom-1771596604059-3ac6c7a8.png" },
            { id: "4", name: "David Kim", role: "Product Manager", company: "FutureTech Systems", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/a-sharp-professional-portrait-of-a-man-d-1771596610655-09ee8c90.png" },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          title="What Our Clients Say"
          description="Hear directly from businesses who have experienced the InDark difference."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Let's Build Something Great"
          description="Ready to transform your IT infrastructure? Reach out to us and let's discuss your next big project."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "company", type: "text", placeholder: "Your Company (Optional)" },
          ]}
          textarea={{ name: "message", placeholder: "Tell us about your project...", rows: 5, required: true }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/an-abstract-futuristic-network-connectio-1771596619566-17c4a6c0.png"
          imageAlt="Abstract network connections symbolizing communication"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="InDark"
          leftLink={{ text: "Privacy Policy", href: "/privacy" }}
          rightLink={{ text: "Terms of Service", href: "/terms" }}
        />
      </div>
    </ThemeProvider>
  );
}
