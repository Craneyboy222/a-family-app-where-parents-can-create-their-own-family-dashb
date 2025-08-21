module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    customKey: 'my-value',
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback.fs = false;
    }
    return config;
  },
};