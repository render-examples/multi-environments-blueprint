const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    service: 'Customer Portal',
    environment: process.env.NODE_ENV || 'development',
    featureFlag: process.env.FEATURE_FLAG || 'none',
    apiBaseUrl: process.env.API_BASE_URL || 'not set'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Customer portal running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`Feature flag: ${process.env.FEATURE_FLAG}`);
});

