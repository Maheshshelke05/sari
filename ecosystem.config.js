module.exports = {
  apps: [{
    name: 'saree-shop',
    script: 'server.ts',
    interpreter: 'node',
    interpreter_args: '--loader tsx',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
