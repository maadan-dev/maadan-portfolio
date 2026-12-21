/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  async headers() {
    return [
      {
        source: '/resume/Yekeen_Maadan_Resume.pdf',
        headers: [
          {
            key: 'Content-Disposition',
            value: 'attachment; filename="Yekeen_Maadan_Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
