"use client";

import React from "react";

import useInView from "@/app/hooks/useInView";

const ProblemSolv = () => {
  const { ref, isVisible } = useInView({ threshold: 0.2 });
  return (
    <section className="min-h-screen py-5">
      <div className="container mx-auto px-4">
        {/* ROW */}
        <div className="flex flex-wrap">
          {/* LEFT COLUMN (col-md-6) */}
          <div className="w-full md:w-1/2 md:p-8 py-8 md:sticky md:top-20 md:h-fit">
            <div className="max-w-xl mb-3">
              <h2
                ref={ref}
                className={`fade-up ${
                  isVisible ? "show" : ""
                } text-[34px] text-(--dgreen) mb-3 max-w-75`}
              >
                Our Approach to <span className="font-bold">Create Value</span>
              </h2>

              <p
                ref={ref}
                className={`fade-up ${
                  isVisible ? "show" : ""
                } text-xl font-medium text-(--dgreen) mb-3`}
              >
                We operate on a fractional leadership and project-based model
                enabling clients to access senior industry expertise without
                long-term overheads.
              </p>

              <p
                ref={ref}
                className={`fade-up ${
                  isVisible ? "show" : ""
                } text-xl font-medium text-(--dgreen) mb-3`}
              >
                At LeapBridge, we believe in bridging the gap between
                Organisation Strategy & On-ground Execution. Our approach blends
                data-backed analytics with field-tested pragmatism, ensuring
                every recommendation can be executed and sustained on ground.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN (col-md-6) */}
          <div
            className="w-full md:w-1/2 md:p-8 py-8 space-y-6 right-sticky-process text-white 
                      [&>*:nth-child(odd)]:bg-(--dgreen) 
                      [&>*:nth-child(even)]:bg-(--dgreen2) 
                      *:rounded-lg *:p-8 *:lg:px-18 *:mb-0"
          >
            <div ref={ref} className={`fade-up ${isVisible ? "show" : ""}`}>
              <h3 className="text-[60px] md:text-[80px] lg:text-[100px] font-light">
                1
              </h3>
              <h4 className="font-medium leading-[120%] text-3xl mb-6">
                GTM TRANSFORMATION
              </h4>
              <p className="text-[18px] lg:text-[20px]">
                We redefine go-to-market strategy to deliver profitable,
                scalable growth through sharper market design and execution
                excellence.
              </p>
            </div>

            <div>
              <h3 className="text-[60px] md:text-[80px] lg:text-[100px] font-light">
                2
              </h3>
              <h4 className="font-medium leading-[120%] text-3xl mb-6">
                NETWORK EFFICIENCY
              </h4>
              <p className="text-[18px] lg:text-[20px]">
                We partner with organizations to drive efficiencies across sales & distribution verticals.
              </p>
            </div>

            <div>
              <h3 className="text-[60px] md:text-[80px] lg:text-[100px] font-light">
                3
              </h3>
              <h4 className="font-medium leading-[120%] text-3xl mb-6">
                CAPABILITY
              </h4>
              <p className="text-[18px] lg:text-[20px]">
                Building the right people and process capabilities to sustain transformation and accelerate performance.
              </p>
            </div>

            <div>
              <h3 className="text-[60px] md:text-[80px] lg:text-[100px] font-light">
                4
              </h3>
              <h4 className="font-medium leading-[120%] text-3xl mb-6">
                TECHNOLOGY & DATA ANALYTICS
              </h4>
              <p className="text-[18px] lg:text-[20px]">
                 Embedding technology and analytics to make decisions faster, smarter, and more predictive.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolv;
