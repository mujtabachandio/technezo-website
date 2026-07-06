"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import client from "@/sanity/lib/client";

// Default values (fallback if CMS data not available)
const defaultOverallRating = 4.9;
const defaultTotalReviews = 209;

export default function GoogleReviews() {
  const [overallRating, setOverallRating] = useState(defaultOverallRating);
  const [totalReviews, setTotalReviews] = useState(defaultTotalReviews);

  // Fetch overall rating and total reviews from Sanity CMS
  useEffect(() => {
    async function fetchReviewStats() {
      try {
        const data = await client.fetch(`
          *[_type == "googleReviews"][0]{
            overallRating,
            totalReviews
          }
        `);

        if (data) {
          if (data.overallRating !== undefined) {
            setOverallRating(data.overallRating);
          }
          if (data.totalReviews !== undefined) {
            setTotalReviews(data.totalReviews);
          }
        }
      } catch (error) {
        console.error("Error fetching review stats:", error);
        // Keep default values on error
      }
    }

    fetchReviewStats();
  }, []);

  return (
    <section className="bg-white py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-center gap-4 md:gap-10">
          <div className="flex items-center space-x-2">
            {/* Google Logo */}
            <Image
              src="/google-logo.webp"
              alt="Google"
              width={92}
              height={30}
              className="h-7 w-auto"
              priority
            />
            <span className="text-xl md:text-2xl font-normal text-gray-900">
              Reviews
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
            {/* Rating Section */}
            <div className="flex items-center space-x-2">
              <span className="text-3xl md:text-4xl font-normal text-gray-900">
                {overallRating.toFixed(1)}
              </span>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 md:w-6 md:h-6 ${
                      i < Math.floor(overallRating)
                        ? "text-yellow-400 fill-current"
                        : i < overallRating
                          ? "text-yellow-400 fill-current opacity-50"
                          : "text-gray-300"
                    }`}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 text-base md:text-lg">
                ({totalReviews.toLocaleString()})
              </span>
            </div>

            {/* Review Button */}
            <a
              href="https://www.google.com/maps/place/Technezo/data=!4m2!3m1!1s0x0:0x2fbed304f83f1391?sa=X&ved=1t:2428&ictx=111"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 rounded-md font-medium transition-colors text-sm md:text-base"
            >
              Review us on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
