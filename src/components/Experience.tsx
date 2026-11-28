import React from 'react';
import { Calendar, MapPin, Briefcase, GraduationCap, Award, TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      type: 'work',
      title: 'AI Developer | Web Designer',
      company: 'Fin Infocom (Grafterr.com)',
      location: 'Remote',
      period: 'July 2026 - Present',
      description: 'Working as an AI Developer and Web Designer, contributing to AI-driven web solutions and modern website design. Extensively worked on Grafterr.com — developed and customized web features, managed food order management workflows, and ensured smooth order handling for restaurant clients.',
      achievements: [
        'Built an AI-powered website generation automation with n8n: when an email arrives requesting a new restaurant website, the workflow extracts content, images, and attachments, maps them into an existing template, and uses AI to generate or complete missing restaurant-specific content — producing a complete site in about 5–6 minutes.',
        <>
          Designed and developed multiple client websites end-to-end, including:{' '}
          <a href="https://banginbites.net/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300">
            banginbites.net
          </a>
          {', '}
          <a href="https://eatkrunx.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300">
            eatkrunx.com
          </a>
          {', and '}
          <a href="https://portopiripiri.co.uk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300">
            portopiripiri.co.uk
          </a>
          .
        </>,
        'Implemented client-specific features, responsive layouts, and real-time website updates for seamless performance.',
        'Used Jenkins for build and deployment (CI/CD) workflows, ensuring reliable and faster releases.'
      ],
      links: [
        { label: 'Bangin Bites', href: 'https://banginbites.net/' },
        { label: 'Eat Krunx', href: 'https://eatkrunx.com/' },
        { label: 'Porto Piri Piri', href: 'https://portopiripiri.co.uk/' },
      ],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      type: 'work',
      title: 'WordPress Developer | Shopify Developer',
      company: 'The Threo Media',
      location: 'Ahmedabad, Gujarat',
      period: 'Feb 2026 - June 2026',
      description: 'Worked on WordPress and Shopify projects, including theme customization, content updates, and managing both frontend and backend tasks. Built and maintained responsive websites, handled client requirements, and ensured smooth performance and user-friendly interfaces.',
      achievements: [
        'Customized WordPress themes and managed complete website structure for client projects.',
        'Worked on Shopify stores including product setup, collections, and UI improvements.',
        'Handled client-driven changes, content updates, and ensured mobile responsiveness.',
        'Improved overall website usability and navigation for better user experience.'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      type: 'work',
      title: 'Javascript Developer',
      company: 'Shiv Aurica',
      location: 'Ahmedabad, Gujarat',
      period: 'May 2025 - Jan 2026',
      description: 'Worked on designing and developing user-friendly web interfaces. Focused on improving performance, writing clean code, and collaborating with the team to deliver high-quality frontend features.',
      achievements: [
        'Improved frontend performance and code quality by leading optimization efforts, and implementing testing workflows.',
        'Working on live projects, developing and customizing websites using WordPress and Shopify.',
        'Implementing client-specific features and ensuring responsive, user-friendly design.'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      type: 'work',
      title: 'MERN Stack Developer',
      company: 'TheSSML',
      location: 'Remote',
      period: '2024 - 2025',
      description: 'Led the end-to-end development of full-stack applications using the MERN stack. Focused on performance optimization, API integration, and seamless user experience. Played a key role in improving system efficiency and deployment workflows.',
      achievements: [
        'Built and deployed 5 full-stack features that boosted user engagement by 35%',
        'Integrated 15+ third-party APIs including secure payment gateways',
        'Optimized MongoDB queries and backend logic to improve load time by 50%',
        'Implemented CI/CD pipeline using GitHub Actions, cutting deployment time by 80%'
      ],
      color: 'from-green-500 to-emerald-500'
    },
  ];

  const education = [
    {
      type: 'education',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      school: 'Parul Institute of Engineering and Technology',
      location: 'Vadodara, Gujarat',
      period: '2021 - 2025',
      description: 'Comprehensive education in computer science with a focus on software engineering, algorithms, and system design.',
      achievements: [
        'CGPA: 7.64/10'
      ],
      color: 'from-orange-500 to-red-500'
    }

  ];

  const getSortYear = (period: string) => {
    const match = period.match(/(\d{4})/g);
    if (!match) return 0;
    // Prefer end year when present (e.g. "2021 - 2025"), else start year
    return parseInt(match[match.length - 1], 10);
  };

  const allItems = [...experiences, ...education].sort((a, b) => {
    const yearDiff = getSortYear(b.period) - getSortYear(a.period);
    if (yearDiff !== 0) return yearDiff;
    // Keep "Present" roles first within the same year
    const aPresent = a.period.includes('Present') ? 1 : 0;
    const bPresent = b.period.includes('Present') ? 1 : 0;
    return bPresent - aPresent;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'work':
        return <Briefcase className="w-6 h-6" />;
      case 'education':
        return <GraduationCap className="w-6 h-6" />;
      case 'certification':
        return <Award className="w-6 h-6" />;
      default:
        return <Briefcase className="w-6 h-6" />;
    }
  };

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
              <TrendingUp size={16} className="mr-2" />
              Career Journey
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Experience &
              <span className="block bg-gradient-to-r from-orange-600 via-red-600 to-purple-600 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A journey of continuous learning, growth, and delivering impactful solutions
              across diverse technologies and industries.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-orange-500 rounded-full"></div>

            <div className="space-y-12">
              {allItems.map((item, index) => (
                <div key={index} className="relative flex items-start group">
                  {/* Timeline Dot */}
                  <div className={`absolute left-6 w-6 h-6 rounded-full bg-gradient-to-r ${item.color} border-4 border-white dark:border-gray-900 shadow-lg group-hover:scale-125 transition-transform z-10`}>
                  </div>

                  {/* Content */}
                  <div className="ml-20 w-full">
                    <div className={`bg-gradient-to-br ${item.color} p-[1px] rounded-2xl group-hover:scale-105 transition-all duration-300`}>
                      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 h-full">
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                              {item.type === 'work' ? item.title : item.degree}
                            </h3>
                            <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-2">
                              {item.type === 'work' ? item.company : item.school}
                            </p>
                            <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300 mb-4">
                              <div className="flex items-center space-x-1">
                                <Calendar size={16} />
                                <span className="text-sm font-medium">{item.period}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin size={16} />
                                <span className="text-sm font-medium">{item.location}</span>
                              </div>
                            </div>
                          </div>
                          <div className={`p-4 rounded-xl bg-gradient-to-r ${item.color} text-white`}>
                            {getIcon(item.type)}
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Key Achievements:
                          </h4>
                          <ul className="space-y-2">
                            {item.achievements.map((achievement, achievementIndex) => (
                              <li key={achievementIndex} className="flex items-start space-x-3">
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color} mt-2 flex-shrink-0`}></div>
                                <span className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                  {achievement}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {'links' in item && item.links && item.links.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-3">
                            {item.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                              >
                                {link.label}
                                <span className="ml-1.5">↗</span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
};

export default Experience;