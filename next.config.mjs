import { withPayload } from '@payloadcms/next/withPayload'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  // The seed script reads these poster images at runtime, so ship them with the serverless functions.
  outputFileTracingIncludes: { '/**/*': ['./src/seed/images/**'] },
}

export default withPayload(nextConfig, { devBundleServerPackages: false });
