module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.minimize = true;
    }
    return config;
  },
}
