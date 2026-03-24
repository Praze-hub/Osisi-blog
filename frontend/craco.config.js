const path = require('path')

module.exports = {
  webpack: {
    alias: {
      '@/convex': path.resolve(__dirname, '../convex'),
      '@': path.resolve(__dirname, './src'),
    }
  }
}