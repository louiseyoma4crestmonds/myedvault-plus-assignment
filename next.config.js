/** @type {import('next').NextConfig} */
const withTM = require("next-transpile-modules")(["@floating-ui/react"]);

module.exports = withTM({
  // your custom config goes here
  swcMinify: false,

  reactStrictMode: true,
  images: {
    domains: [
      "crestlearn-profile-photos.s3.eu-west-2.amazonaws.com",
      "crestlearn-certificates.s3.eu-west-2.amazonaws.com",
      "crestlearn-profile-photos.s3.amazonaws.com",
    ], //  TODO: Remove once linked up to the real API
  },

  webpack: (config, options) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };

    config.resolve.fallback = {
      ...config.resolve.fallback,
      canvas: false,
    };

    if (!options.dev) {
      // Use a custom devtool value
      config.devtool = options.isServer ? false : "source-map";
    }

    return config;
  },
});

// /** @type {import('next').NextConfig} */
// const withTM = require("next-transpile-modules")(["@floating-ui/react"]);

// const securityHeaders = [
//   {
//     key: "X-Content-Type-Options",
//     value: "nosniff",
//   },
//   {
//     key: "X-Frame-Options",
//     value: "SAMEORIGIN",
//   },
//   {
//     key: "Referrer-Policy",
//     value: "strict-origin-when-cross-origin",
//   },
//   // {
//   //   key: "Permissions-Policy",
//   //   value: "camera=(), microphone=(), geolocation=()",
//   // },
// ];

// module.exports = withTM({
//   swcMinify: false,

//   reactStrictMode: true,

//   images: {
//     domains: [
//       "crestlearn-profile-photos.s3.eu-west-2.amazonaws.com",
//       "crestlearn-certificates.s3.eu-west-2.amazonaws.com",
//       "crestlearn-profile-photos.s3.amazonaws.com",
//     ],
//   },

//   async headers() {
//     return [
//       {
//         source: "/(.*)",
//         headers: securityHeaders,
//       },
//     ];
//   },

//   webpack: (config, options) => {
//     config.resolve.alias = {
//       ...config.resolve.alias,
//       canvas: false,
//     };

//     config.resolve.fallback = {
//       ...config.resolve.fallback,
//       canvas: false,
//     };

//     if (!options.dev) {
//       config.devtool = options.isServer ? false : "source-map";
//     }

//     return config;
//   },
// });
