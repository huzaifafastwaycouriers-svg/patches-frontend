import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "picsum.photos",
      "images.unsplash.com",
      // "pub-d73aec74baf34edea1703d8210bbb43a.r2.dev",
      "pub-d73aec74baf34edea1703d8210bbb43a.r2.dev",
      "allcommerce-s3-bucket.s3.us-east-1.amazonaws.com",
      "via.placeholder.com",
      "res.cloudinary.com",
    ],
  },
};

export default nextConfig;
