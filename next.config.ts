import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Stop `next dev` from writing a managed AGENTS.md into the repo.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
