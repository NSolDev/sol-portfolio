import type { NextConfig } from 'next';
const config: NextConfig = {
  devIndicators: false,
  productionBrowserSourceMaps: false,
  agentRules: false,
  experimental: { agentUpgrade: 'security' },
};
export default config;
