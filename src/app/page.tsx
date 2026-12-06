"use client";

import React from "react";
import Layout1 from "@/components/layout/Layout1";
import Hero from "@/components/main-screen/Hero";
import Modes from "@/components/main-screen/Modes";
import About from "@/components/main-screen/About";
import ShippingProcess from "@/components/main-screen/ShippingProcess";
import Services from "@/components/main-screen/Services";
import WhyChooseUs from "@/components/main-screen/WhyChooseUs";
import Partners from "@/components/main-screen/Partners";
import Testimonials from "@/components/main-screen/Testimonials";
import Portfolio from "@/components/main-screen/Portfolio";
import Team from "@/components/main-screen/Team";
import Faq from "@/components/main-screen/Faq";

const HomePage: React.FC = () => (
    <Layout1>
        <Hero />
        <Modes />
        <About />
        <ShippingProcess />
        <Services />
        <WhyChooseUs />
        <Partners />
        <Testimonials />
        <Portfolio />
        <Team />
        <Faq />
    </Layout1>
);

export default HomePage;
