module.exports = {
  apps: [
    {
      name: 'safrplus-website',
      script: 'server.js',
      instances: 1, // Single instance for low resources
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || 3000,
        HOSTNAME: process.env.HOSTNAME || 'localhost'
      },
      // Memory optimization
      max_memory_restart: '100M', // Restart if memory exceeds 100MB
      node_args: '--max-old-space-size=128', // Limit Node.js memory to 128MB
      // Auto-restart settings
      watch: false,
      ignore_watch: ['node_modules', '.next', 'out'],
      // Logging
      log_file: './logs/combined.log',
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      // Performance
      min_uptime: '10s',
      max_restarts: 5,
      restart_delay: 4000
    }
  ]
}; 