import './style.css'

// Northern Trust 2025 Mission and Goals Data
const northernTrustData = {
  hero: {
    title: "Transforming Ideas Into Action",
    subtitle: "Northern Trust 2025 Mission & Strategic Goals",
    description: "Guided by our founding principles of service, expertise and integrity, we are passionate experts from around the globe who turn ideas into action to help the world's most successful individuals, families and institutions achieve their goals."
  },
  mission: {
    title: "Our Mission",
    statement: "To be the premier provider of wealth management services and investment solutions, delivering exceptional value through innovation, expertise, and unwavering commitment to our clients' success."
  },
  principles: [
    {
      title: "Service",
      description: "Delivering exceptional client experiences through personalized attention and dedicated support.",
      icon: "🤝"
    },
    {
      title: "Expertise", 
      description: "Leveraging deep market knowledge and innovative solutions to drive client success.",
      icon: "🎯"
    },
    {
      title: "Integrity",
      description: "Maintaining the highest ethical standards and building trust through transparency.",
      icon: "🛡️"
    }
  ],
  goals2025: [
    {
      category: "Technology & Innovation",
      goals: [
        "Accelerate AI integration across investment platforms",
        "Enhance digital client experiences and self-service capabilities",
        "Implement advanced cybersecurity and data protection measures"
      ]
    },
    {
      category: "Global Expansion",
      goals: [
        "Expand presence in key APAC markets",
        "Strengthen European wealth management services",
        "Develop new emerging market opportunities"
      ]
    },
    {
      category: "Sustainability & ESG",
      goals: [
        "Achieve carbon neutrality across operations",
        "Integrate ESG factors into all investment strategies",
        "Lead industry in sustainable finance solutions"
      ]
    },
    {
      category: "Client Excellence",
      goals: [
        "Deliver personalized wealth management experiences",
        "Expand institutional investment capabilities",
        "Enhance financial planning and advisory services"
      ]
    }
  ],
  impact: {
    title: "Community Impact Focus Areas",
    areas: [
      { name: "Food Security", description: "Supporting food access and nutrition programs", color: "bg-green-100 text-green-800" },
      { name: "Housing", description: "Promoting affordable housing initiatives", color: "bg-blue-100 text-blue-800" },
      { name: "Healthcare", description: "Improving healthcare access and quality", color: "bg-red-100 text-red-800" },
      { name: "Education", description: "Enhancing educational opportunities and outcomes", color: "bg-purple-100 text-purple-800" }
    ]
  }
};

// Component creation functions
function createHeroSection() {
  return `
    <section class="hero-pattern bg-gradient-to-br from-northern-light-blue to-white py-20 lg:py-32">
      <div class="max-w-7xl mx-auto section-padding">
        <div class="text-center">
          <h1 class="text-5xl lg:text-7xl font-bold gradient-text mb-6 animate-fade-in">
            ${northernTrustData.hero.title}
          </h1>
          <p class="text-xl lg:text-2xl text-northern-blue mb-8 max-w-4xl mx-auto font-medium">
            ${northernTrustData.hero.subtitle}
          </p>
          <p class="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            ${northernTrustData.hero.description}
          </p>
          <div class="mt-10">
            <button class="bg-northern-blue text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore Our Vision
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createMissionSection() {
  return `
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto section-padding">
        <div class="text-center mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold text-northern-blue mb-6">
            ${northernTrustData.mission.title}
          </h2>
          <p class="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            ${northernTrustData.mission.statement}
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          ${northernTrustData.principles.map(principle => `
            <div class="card-hover bg-northern-gray rounded-2xl p-8 text-center">
              <div class="text-4xl mb-4">${principle.icon}</div>
              <h3 class="text-2xl font-bold text-northern-blue mb-4">${principle.title}</h3>
              <p class="text-gray-600 leading-relaxed">${principle.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function createGoalsSection() {
  return `
    <section class="py-20 bg-gradient-to-br from-northern-blue to-northern-green text-white">
      <div class="max-w-7xl mx-auto section-padding">
        <div class="text-center mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold mb-6 text-white">2025 Strategic Goals</h2>
          <p class="text-xl text-white opacity-90 max-w-3xl mx-auto">
            Our roadmap for delivering exceptional value and driving innovation across all areas of our business.
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          ${northernTrustData.goals2025.map(category => `
            <div class="bg-white rounded-2xl p-8 card-hover shadow-lg">
              <h3 class="text-2xl font-bold mb-6 text-northern-blue">${category.category}</h3>
              <ul class="space-y-4">
                ${category.goals.map(goal => `
                  <li class="flex items-start">
                    <span class="text-northern-green mr-3 mt-1 font-bold">✓</span>
                    <span class="text-gray-700 leading-relaxed">${goal}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function createImpactSection() {
  return `
    <section class="py-20 bg-northern-gray">
      <div class="max-w-7xl mx-auto section-padding">
        <div class="text-center mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold text-northern-blue mb-6">
            ${northernTrustData.impact.title}
          </h2>
          <p class="text-xl text-gray-700 max-w-3xl mx-auto">
            We focus our resources and expertise on fundamental areas that enrich communities and create pathways to opportunity.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${northernTrustData.impact.areas.map(area => `
            <div class="card-hover bg-white rounded-2xl p-6 text-center shadow-lg">
              <div class="inline-block px-4 py-2 rounded-full ${area.color} text-sm font-semibold mb-4">
                ${area.name}
              </div>
              <p class="text-gray-600 text-sm leading-relaxed">${area.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function createFooter() {
  return `
    <footer class="bg-northern-blue text-white py-12">
      <div class="max-w-7xl mx-auto section-padding">
        <div class="text-center">
          <h3 class="text-2xl font-bold mb-4">Ready to Transform Ideas Into Action?</h3>
          <p class="text-gray-300 mb-8 max-w-2xl mx-auto">
            Partner with Northern Trust to achieve your financial goals through our expertise, innovation, and unwavering commitment to excellence.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button class="bg-northern-gold text-northern-blue px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300">
              Contact Us
            </button>
            <button class="border border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-northern-blue transition-all duration-300">
              Learn More
            </button>
          </div>
          <div class="mt-8 pt-8 border-t border-gray-600 text-sm text-gray-400">
            <p>&copy; 2025 Northern Trust. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// Initialize the application
function initApp() {
  const app = document.querySelector('#app');
  
  const appHTML = `
    <div class="min-h-screen">
      ${createHeroSection()}
      ${createMissionSection()}
      ${createGoalsSection()}
      ${createImpactSection()}
      ${createFooter()}
    </div>
  `;
  
  app.innerHTML = appHTML;
  
  // Add smooth scrolling and animation on scroll
  addScrollAnimations();
}

function addScrollAnimations() {
  // Add intersection observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe all sections
  setTimeout(() => {
    const sections = document.querySelectorAll('section > div');
    sections.forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(30px)';
      section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(section);
    });
  }, 100);
}

// Start the application
initApp();
