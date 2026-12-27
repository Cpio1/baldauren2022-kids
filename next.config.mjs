const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  trailingSlash: true,
};
