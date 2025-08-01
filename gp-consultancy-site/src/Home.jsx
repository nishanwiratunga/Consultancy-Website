import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="p-4 space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-600 text-white p-10 rounded-2xl shadow-lg">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold mb-4">Dr Nishan Wiratunga</h1>
          <p className="text-xl mb-6">
            Strategic GP Advisor | Primary Care Consultant | System Leader
          </p>
          <Button className="text-lg">Book a Free Consultation</Button>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="grid md:grid-cols-2 gap-6">
        {[
          {
            title: "GP Practice Development",
            points: [
              "Business resilience & sustainability",
              "Workforce planning & retention",
              "CQC compliance",
            ],
          },
          {
            title: "PCN & Federation Support",
            points: [
              "ARRS role optimisation",
              "Board governance & strategy",
              "Clinical leadership development",
            ],
          },
          {
            title: "ICB & System Consultancy",
            points: [
              "Place-based strategy",
              "Integrated pathway design",
              "Stakeholder engagement",
            ],
          },
          {
            title: "Training & Mentorship",
            points: [
              "GP Trainer & Appraiser",
              "Mentoring for clinicians",
              "Bespoke PLT & training sessions",
            ],
          },
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-800">
                {service.title}
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {service.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* About Section */}
      <section className="bg-blue-100 p-6 rounded-2xl shadow-inner">
        <h2 className="text-3xl font-bold mb-4">Why Work With Me?</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>20+ years of frontline and strategic GP experience</li>
          <li>Founding Director of Coventry & Rugby GP Alliance</li>
          <li>Trusted advisor to ICBs, LMCs, and Federations</li>
          <li>Clinician-led, patient-focused approach</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="bg-white border p-6 rounded-2xl shadow">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex items-center gap-2">
            <Mail className="text-blue-600" />
            <span>nishanw@doctors.org.uk</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-blue-600" />
            <span>07973 427 661</span>
          </div>
        </div>
      </section>
    </div>
  );
}
