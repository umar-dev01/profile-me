const projects = {
  "job-portal": {
    title: "Job Portal Application",
    category: "Full-stack",
    filter: "fullstack",
    description:
      "A job portal with candidate application workflows, admin dashboards, and real-time updates. Built with Next.js, TypeScript, React, Django, and WebSockets.",
    stack: ["Next.js", "TypeScript", "React", "Django", "WebSockets"],
    image: "/images/projects/job-portal-dashboard.jpeg",
    imageAlt: "Job portal admin dashboard showing job listings, application counts, and filters",
    detailImages: [
      {
        src: "/images/projects/xis-careers-portal.png",
        alt: "XIS.ai careers portal landing page with information about open roles",
        caption: "XIS.ai careers portal",
      },
    ],
  },
  "walmart-bakery-scanning": {
    title: "Walmart Bakery Product Scanning System",
    category: "AI & computer vision",
    filter: "ai",
    description:
      "A computer-vision workflow for Walmart bakery operations, with product-specific camera calibration, frame capture, and model conversion for baked goods such as baguettes and donuts.",
    stack: ["Next.js", "React", "Django", "WebSockets", "Docker", "AWS EC2"],
    image: "/images/projects/walmart-bakery-product-selection.png",
    imageAlt: "Walmart bakery scanning system product selection screen with Baguette and Donut workflows",
    detailImages: [
      {
        src: "/images/projects/walmart-bakery-setup.png",
        alt: "Baguette setup screen for camera calibration, image capture, and model conversion",
        caption: "Baguette setup and preparation",
      },
    ],
  },
  "data-annotation": {
    title: "CVAT Data Annotation Tool",
    category: "AI & computer vision",
    filter: "ai",
    description:
      "A private image and video annotation tool for an internal AI team, built with Next.js and Django.",
    stack: ["Next.js", "Django"],
    image: "/images/projects/cvat-data-annotation.png",
    imageAlt: "Image annotation editor displaying a dataset with annotation tools",
  },
  "hekto-ecommerce": {
    title: "Hekto E-Commerce Platform",
    category: "Full-stack",
    filter: "fullstack",
    description:
      "An e-commerce application with a product storefront and shopping workflows, built with React, Node.js, Express, and MongoDB.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/images/projects/hekto-storefront.png",
    imageAlt: "Hekto furniture storefront featuring a new collection and a pink accent chair",
    detailImages: [
      {
        src: "/images/projects/hekto-featured-products.jpeg",
        alt: "Hekto featured-products carousel showing cantilever chairs",
        caption: "Featured products",
      },
    ],
  },
  "video-downloader": {
    title: "Video Downloader",
    category: "Full-stack",
    filter: "fullstack",
    description:
      "A web interface for choosing supported video sources and download options.",
    stack: ["Next.js", "Flask", "Django"],
    image: "/images/projects/video-downloader.jpeg",
    imageAlt: "Video Downloader interface with supported platforms and download options",
  },
};

export default projects;
