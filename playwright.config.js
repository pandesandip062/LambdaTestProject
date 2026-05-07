require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  workers: 2,

  projects: [
    {
      name: 'lambdatest-edge',
      use: {
        connectOptions: {
          wsEndpoint: `wss://${process.env.LT_USERNAME}:${process.env.LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
            browserName: 'MicrosoftEdge',   // safer than 'edge'
        browserVersion: 'latest',
        platformName: 'Linux',  
            build: 'Playwright HyperExecute Build',
            name: 'LambdaTest assignment',
            network: true,
            video: true,
            console: true,
            visual: true,
          }))}`,
        },
      },
    },
  ],
});