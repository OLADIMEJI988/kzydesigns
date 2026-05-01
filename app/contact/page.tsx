"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    subject: "",
  });

  const [errors, setErrors] = useState<any>({});

  const subjects = [
    "General Inquiry",
    "Website Development",
    "Brand design",
    "E-commerce",
  ];

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err: any = {};

    if (!form.firstName) err.firstName = true;
    if (!form.lastName) err.lastName = true;

    if (!form.email) err.email = true;
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = true;

    if (!form.phone) err.phone = true;
    if (!form.subject) err.subject = true;
    if (!form.message) err.message = true;

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      console.log("Submitted:", form);
    }
  };

  return (
    <div className="text-[#080735] bg-[var(--background)] font-[Interregular]">
      <Navbar />

      {/* HEADER */}
      <div className="mt-12 text-[var(--text)]  lg:mt-13 flex flex-col items-center text-center">
        <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight">
          Contact Us
        </p>
        <p className="text-sm sm:text-base">
          Any question or remarks? Just write us a message!
        </p>
      </div>

      <div className="2xl:px-[5%] lg:px-[3%] px-4 sm:px-6">
        <div className="mt-10 sm:mt-18 mb-30 sm:mb-37.5 bg-[#FAFAFD] p-2.5 sm:pr-9.5 flex flex-col lg:flex-row gap-6 sm:gap-9.5">

          <div className="bg-[var(--contactbg)] w-full lg:w-121.75 h-auto lg:h-161.75 p-7 sm:p-10 text-[#F6F7FB] rounded-xl lg:rounded-l-xl">
            <div className="flex flex-col gap-1.5">
              <p className="font-[Intersemibold] text-[24px] sm:text-[28px]">
                Contact Information
              </p>
              <p className="text-[14px] sm:text-[18px] text-[#D4D4F2]">
                Tell us your brand goals, let’s build it right!
              </p>
            </div>

            <div className="mt-10 sm:mt-27.75 flex flex-col gap-8 sm:gap-12.5">
              <div className="flex gap-4 sm:gap-6.25 items-center">
                <Image src="/phone.svg" alt="phone" width={20} height={20} />
                <p className="text-sm sm:text-base">+86 155 2783 9816</p>
              </div>

              <div className="flex gap-4 sm:gap-6.25 items-center">
                <Image src="/email.svg" alt="email" width={20} height={20} />
                <p className="text-sm sm:text-base">info@kzydesigns.com</p>
              </div>

              <div className="flex gap-4 sm:gap-6.25 items-center">
                <Image src="/location.svg" alt="location" width={20} height={20} />
                <p className="text-sm sm:text-base">Wuhan, China</p>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-6 mt-10 sm:mt-45.75">
              <div className="flex items-center justify-center w-7.5 h-7.5 bg-[#1C1A4A] rounded-full">
                <Image src="/instagramwhite.svg" alt="instagram" width={15} height={15} />
              </div>
              <div className="flex items-center justify-center w-7.5 h-7.5 bg-[#f6f7fb] rounded-full">
                <Image src="/whatsapp.svg" alt="whats" width={15} height={15} />
              </div>
              <div className="flex items-center justify-center w-7.5 h-7.5 bg-[#1C1A4A] rounded-full">
                <Image src="/linkedinwhite.svg" alt="linkedin" width={15} height={15} />
              </div>
            </div>
          </div>

          <div className="py-8 sm:py-12.5 w-full lg:w-147.75">
            <div className="flex flex-col gap-10 sm:gap-12.75">

              <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
                {["firstName", "lastName"].map((field) => (
                  <div key={field} className="w-full">
                    <p>{field === "firstName" ? "First Name" : "Last Name"}</p>
                    <input
                      name={field}
                      value={form[field as keyof typeof form]}
                      onChange={handleChange}
                      className={`mt-3 sm:mt-5 w-full bg-transparent border-b outline-none ${
                        errors[field] ? "border-red-500" : "border-[#8A8AB0]"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
                {["email", "phone"].map((field) => (
                  <div key={field} className="w-full">
                    <p>{field === "email" ? "Email" : "Phone Number"}</p>
                    <input
                      name={field}
                      value={form[field as keyof typeof form]}
                      onChange={handleChange}
                      className={`mt-3 sm:mt-5 w-full bg-transparent border-b outline-none ${
                        errors[field] ? "border-red-500" : "border-[#8A8AB0]"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 sm:mt-14 flex flex-col gap-4 sm:gap-5">
              <p>Select Subject</p>

              <div className="flex flex-wrap gap-4 sm:gap-3.5 text-[14px] sm:text-[15px]">
                {subjects.map((item) => (
                  <div
                    key={item}
                    onClick={() => setForm({ ...form, subject: item })}
                    className="flex gap-2 items-center cursor-pointer"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full ${
                        form.subject === item
                          ? "bg-[#080735]"
                          : "bg-[#E6E6FA]"
                      }`}
                    />
                    <p>{item}</p>
                  </div>
                ))}
              </div>

              {errors.subject && (
                <p className="text-red-500 text-sm">Select a subject</p>
              )}
            </div>

            <div className="mt-10 sm:mt-15">
              <p>Message</p>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className={`mt-3 sm:mt-5 w-full bg-transparent border outline-none p-2 rounded-md ${
                  errors.message ? "border-red-500" : "border-[#8A8AB0]"
                }`}
              />
            </div>

            <div className="mt-7 flex justify-center sm:justify-end">
              <div
                onClick={handleSubmit}
                className="bg-[#080735] w-full sm:w-48.25 py-3.5 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition"
              >
                <p className="text-[#F6F7FB]">Send Message</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}