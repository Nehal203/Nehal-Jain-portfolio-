import React, { useState } from 'react';
import { ExternalLink, Github, Laptop, ShoppingCart, MessageSquare, Calendar, Users, BarChart3, Filter } from 'lucide-react';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: 'Eat Krunx',
      description: (
        <>
          A client restaurant website developed at{" "}
          <span className="font-medium">Fin Infocom (Grafterr.com)</span> for{" "}
          <a
            href="https://eatkrunx.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            KRUNX
          </a>
          . Built with HTML, CSS, and JavaScript, featuring a bold food-ordering experience with menu sections, locations, gallery, and franchise pages for crispy chicken and pizza.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://eatkrunx.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            eatkrunx.com
          </a>
        </>
      ),
      image: '/images/eatkrunx.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      github: 'https://eatkrunx.com/',
      demo: 'https://eatkrunx.com/',
      icon: <Laptop size={24} />,
      featured: true
    },
    {
      title: 'Bangin Bites',
      description: (
        <>
          A client restaurant website developed at{" "}
          <span className="font-medium">Fin Infocom (Grafterr.com)</span> for{" "}
          <a
            href="https://banginbites.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Bangin Bites
          </a>
          {" "}in Wishaw, Scotland. Built with HTML, CSS, and JavaScript, showcasing juicy burgers, loaded fries, wraps, wings, and shakes with dine-in and takeaway ordering flows.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://banginbites.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            banginbites.net
          </a>
        </>
      ),
      image: '/images/banginbites.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      github: 'https://banginbites.net/',
      demo: 'https://banginbites.net/',
      icon: <Laptop size={24} />,
      featured: true
    },
    {
      title: 'Porto Piri Piri',
      description: (
        <>
          A client restaurant website developed at{" "}
          <span className="font-medium">Fin Infocom (Grafterr.com)</span> for{" "}
          <a
            href="https://portopiripiri.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Porto Piri Piri
          </a>
          {" "}in Shawlands, Glasgow. Built with HTML, CSS, and JavaScript, focused on flame-grilled piri piri chicken, rice boxes, and loaded favourites with collection and delivery ordering.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://portopiripiri.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            portopiripiri.co.uk
          </a>
        </>
      ),
      image: '/images/portopiripiri.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      github: 'https://portopiripiri.co.uk/',
      demo: 'https://portopiripiri.co.uk/',
      icon: <Laptop size={24} />,
      featured: true
    },
    {
      title: 'Captcha Crafter',
      description: 'A web-based platform to generate custom CAPTCHAs for securing forms and validating user access.',
      image: '/images/captcha.png',
      tech: ['ReactJs', 'Tailwind', 'Node.js', 'MongoDB'],
      category: 'Full Stack',
      github: 'https://github.com/Sandytherock/Captcha-Crafters',
      demo: 'https://captcha-crafters.vercel.app/',
      icon: <ShoppingCart size={24} />,
      featured: true
    },
    {
      title: 'Tours and Travels',
      description: (
        <>
          A complete travel booking web application developed as part of my professional work at{" "}
          <a
            href="https://shivaurica.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Shiv Aurica
          </a>
          . I was solely responsible for front-end development using React, where I implemented destination search and itinerary planning. The app is designed to offer a seamless travel planning experience for users.
        </>
      ),
      image: '/images/tour.png',
      tech: ['ReactJs', 'JavaScript'],
      category: 'Frontend',
      github: 'https://github.com/Nehal203/travelsNew',
      demo: 'https://github.com/Nehal203/travelsNew',
      icon: <Calendar size={24} />,
      featured: true
    },
    {
      title: 'Parikshit Travels',
      description: (
        <>
          A fully responsive travel website developed as a freelance project for a client under{" "}
          <a
            href="https://parikshittravels.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Parikshit Travels
          </a>
          . I handled both frontend and backend development using WordPress, creating a complete website with a clean and user-friendly design. The platform showcases tour packages like Sikkim and Gangtok, includes easy navigation, mobile responsiveness, and features like contact/WhatsApp integration to improve customer engagement and booking experience.
        </>
      ),
      image: '/images/parikshit.png',
      tech: ['WordPress'],
      category: 'Full Stack',
      github: 'https://parikshittravels.com/',
      demo: 'https://parikshittravels.com/',
      icon: <MessageSquare size={24} />,
      featured: true
    },
    {
      title: 'NITOP Website',
      description: (
        <>
          A modern and visually engaging website developed using HTML, CSS, and JavaScript, focused on delivering a seamless user experience through clean design, smooth animations, and responsive layouts. I recreated the website's functionality and interactive elements, ensuring fast performance, intuitive navigation, and consistent responsiveness across mobile, tablet, and desktop devices. The project emphasizes modern UI/UX principles and dynamic user interactions.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://nitop.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
        </>
      ),
      image: '/images/nitop.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Full Stack',
      github: 'https://nitop.in/',
      demo: 'https://nitop.in/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'ProSight Financial Group',
      description: (
        <>
          A professional financial services website developed using HTML, CSS, and JavaScript, focused on delivering a clean, modern, and trustworthy user experience. The website features a fully responsive layout, intuitive navigation, smooth animations and interactive transitions, and optimized performance across all devices. Built with attention to UI/UX, accessibility, and seamless browsing to effectively showcase financial services and company information.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://prosightfinancialgroup.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
        </>
      ),
      image: '/images/prosight.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Full Stack',
      github: 'https://prosightfinancialgroup.com/',
      demo: 'https://prosightfinancialgroup.com/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'Thinker generation',
      description: (
        <>
          A modern business website developed using Astro and Sanity CMS, focused on performance, responsiveness, and user experience. The website features smooth animations, a clean UI, and dynamic content management through Sanity, allowing content such as text, images, and website sections to be updated directly from an admin dashboard without modifying the code. Built with a scalable and SEO-friendly architecture to ensure fast loading speeds and seamless performance across all devices.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://websitedemo.smartbitdigital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
        </>
      ),
      image: '/images/thinker.png',
      tech: ['Astro', 'Sanity CMS', 'Css', 'JavaScript', 'Html'],
      category: 'Full Stack',
      github: 'https://websitedemo.smartbitdigital.com/',
      demo: 'https://websitedemo.smartbitdigital.com/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'Spanlite Mart',
      description: (
        <>
          A fully functional e-commerce store developed using Shopify, focused on delivering a smooth and user-friendly online shopping experience. I worked on store setup, theme customization, product management, collection organization, responsive design, and overall UI enhancements. The store features intuitive navigation, optimized product pages, and a mobile-friendly layout to improve customer engagement and conversions.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://spanlite-mart.myshopify.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
          <br />
          Password:1
        </>
      ),
      image: '/images/spanlight.png',
      tech: ['Shopify', 'Css', 'JavaScript', 'Html'],
      category: 'Full Stack',
      github: 'https://spanlite-mart.myshopify.com/',
      demo: 'https://spanlite-mart.myshopify.com/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'SuperDesk Website',
      description: (
        <>
          A modern and interactive business website developed with a strong focus on smooth animations, responsive design, and user experience. I recreated the website's functionality, layouts, and visual interactions, implementing engaging UI elements, scroll-based animations, and optimized performance across devices.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://superdesk.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
        </>
      ),
      image: '/images/superdesk.png',
      tech: ['Html', 'Css', 'JavaScript'],
      category: 'Full Stack',
      github: 'https://superdesk.in/',
      demo: 'https://superdesk.in/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'SmartBit Digital Website',
      description: (
        <>
          A business website developed during my tenure at{" "}
          <span className="font-medium">The Threo Media</span>. The project was based on a pre-built WordPress theme provided by the company. I worked on customizing the content, layout, and sections according to client requirements, along with handling backend updates, page structuring, and ensuring responsiveness and smooth user experience.
          <br /><br />
          Live Demo:{" "}
          <a
            href="https://demo.smartbitdigital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            View Website
          </a>
        </>
      ),
      image: '/images/smartbit.png',
      tech: ['WordPress', 'Theme Customization'],
      category: 'Full Stack',
      github: 'https://demo.smartbitdigital.com/',
      demo: 'https://demo.smartbitdigital.com/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'Pawganix E-commerce Store',
      description: (
        <>
          An e-commerce website developed during my work at{" "}
          <span className="font-medium">The Threo Media</span> using Shopify for{" "}
          <a
            href="https://pawganix.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Pawganix
          </a>
          , a pet wellness brand offering natural supplements for dogs and cats. I worked on customizing the Shopify theme, managing product listings, updating content, and handling overall store setup to ensure a smooth shopping experience.
          <br /><br />
          The website includes product categorization, a clean UI, and features focused on improving user engagement and conversions.
        </>
      ),
      image: '/images/pawganix.png',
      tech: ['Shopify'],
      category: 'Full Stack',
      github: 'https://pawganix.com/',
      demo: 'https://pawganix.com/',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'Ecommerce',
      description: (
        <>
          An elegant, responsive e-commerce landing page developed independently by me while working at{" "}
          <a
            href="https://shivaurica.com" // Replace with correct URL if needed
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Shiv Aurica
          </a>
          . Built using React and Tailwind CSS, it was designed to showcase beauty and fashion products with a modern UI, fast performance, and clean layout focused on conversion.
        </>
      ),
      image: '/images/shopify.png',
      tech: ['React'],
      category: 'Frontend',
      github: 'https://github.com/Nehal203/Shopify',
      demo: 'https://github.com/Nehal203/Shopify',
      icon: <MessageSquare size={24} />,
      featured: false
    },
    {
      title: 'Dishout',
      description: (
        <>
          Dishout is a professionally designed landing page built at{" "}
          <a
            href="https://shivaurica.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Shiv Aurica
          </a>
          {" "}for a food-tech platform. I handled the full front-end development using React and Tailwind CSS, focusing on layout design, animation integration, and mobile responsiveness. The platform highlights payment and ordering solutions for restaurants and merchants.
        </>
      ),
      image: '/images/dishout.png',
      tech: ['React'],
      category: 'Frontend',
      github: 'https://github.com/Nehal203/Payflex',
      demo: 'https://payflex-roan.vercel.app/',
      icon: <BarChart3 size={24} />,
      featured: false
    },
    {
      title: 'Weather App',
      description: 'A real-time weather application that allows users to check current weather conditions and forecasts for any location. Built using React for the frontend and integrates APIs to fetch live weather data.',
      image: '/images/weather.png',
      tech: ['React', 'Tailwind'],
      category: 'Full Stack',
      github: 'https://github.com/Nehal203/Weather-App',
      demo: 'https://weather-app-nehal-jains-projects.vercel.app/',
      icon: <Users size={24} />,
      featured: false
    },

  ];

  const categories = ['All', 'Full Stack', 'Frontend', 'Backend'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">
              <Laptop size={16} className="mr-2" />
              Featured Work
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Projects That
              <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                Make Impact
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A curated selection of my recent work showcasing expertise in modern web development,
              from concept to deployment.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Featured Projects</h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-6 right-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-3 rounded-xl text-gray-700 dark:text-gray-300">
                      {project.icon}
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex space-x-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-xl hover:bg-white/30 transition-colors"
                        >
                          <Github size={20} />
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-xl hover:bg-white/30 transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-gray-100 dark:bg-gray-800 rounded-2xl p-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeFilter === category
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* All Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.filter(project => !project.featured).map((project, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-transparent hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-lg text-gray-700 dark:text-gray-300">
                    {project.icon}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md text-xs">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                    >
                      <ExternalLink size={16} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;