/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态导出：生成 out/ 纯静态文件，供 GitHub Pages 等静态托管使用
  output: 'export',
  // 本站图片使用原生 <img> 标签，无需 Next.js 图片优化
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
