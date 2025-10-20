import { LessonContent } from './index';

export const tailwindConfigLessons: LessonContent[] = [
  {
    id: "tailwind-01",
    title: "Tailwind CSS Installation and Setup",
    description: "Install and configure Tailwind CSS in your project with proper build integration",
    duration: "30 minutes",
    difficulty: "beginner",
    objectives: [
      "Install Tailwind CSS via npm",
      "Configure Tailwind with your build tool",
      "Set up the base CSS file",
      "Understand the utility-first approach"
    ],
    prerequisites: [
      "Node.js and npm installed",
      "Basic CSS knowledge",
      "Project setup completed"
    ],
    content: {
      theory: `
        Tailwind CSS is a utility-first CSS framework that provides low-level utility classes 
        to build custom designs without writing custom CSS.
        
        **Key Concepts:**
        - Utility-first: Use small, single-purpose classes
        - Responsive design: Built-in responsive utilities
        - Customizable: Extensive configuration options
        - Performance: Purge unused styles in production
        
        **Installation Methods:**
        - npm/yarn package
        - CDN (for prototyping only)
        - PostCSS plugin
      `,
      practice: `
        **Step 1: Install Tailwind CSS**
        \`\`\`bash
        npm install -D tailwindcss postcss autoprefixer
        npx tailwindcss init -p
        \`\`\`
        
        **Step 2: Configure tailwind.config.js**
        \`\`\`javascript
        /** @type {import('tailwindcss').Config} */
        module.exports = {
          content: [
            "./src/**/*.{html,js,jsx,ts,tsx}",
            "./public/index.html"
          ],
          theme: {
            extend: {},
          },
          plugins: [],
        }
        \`\`\`
        
        **Step 3: Add Tailwind directives to CSS**
        \`\`\`css
        /* src/index.css */
        @tailwind base;
        @tailwind components;
        @tailwind utilities;
        \`\`\`
        
        **Step 4: Import CSS in your main file**
        \`\`\`javascript
        import './index.css'
        \`\`\`
      `,
      examples: [
        "Complete Tailwind installation process",
        "Configuration file setup",
        "Basic utility class usage",
        "Build integration examples"
      ],
      exercises: [
        "Install Tailwind in a new project",
        "Configure content paths correctly",
        "Create a simple styled component",
        "Verify Tailwind is working with browser dev tools"
      ]
    },
    resources: {
      links: [
        "https://tailwindcss.com/docs/installation",
        "https://tailwindcss.com/docs/configuration",
        "https://tailwindcss.com/docs/utility-first"
      ],
      tools: [
        "Tailwind CSS",
        "PostCSS",
        "Autoprefixer"
      ],
      documentation: [
        "Tailwind CSS Documentation",
        "PostCSS Documentation",
        "Build Tool Integration Guides"
      ]
    },
    assessment: {
      questions: [
        "What is the utility-first approach?",
        "Why do we need to configure content paths?",
        "What are the three main Tailwind directives?",
        "How does Tailwind optimize for production?"
      ],
      tasks: [
        "Install Tailwind in a fresh project",
        "Configure for your specific file structure",
        "Create a test page with basic utilities",
        "Verify purging works in production build"
      ]
    }
  },
  {
    id: "tailwind-02",
    title: "Core Utility Classes and Layout",
    description: "Master fundamental Tailwind utilities for layout, spacing, and positioning",
    duration: "45 minutes",
    difficulty: "beginner",
    objectives: [
      "Understand Tailwind's spacing system",
      "Master flexbox and grid utilities",
      "Learn positioning and display classes",
      "Apply responsive design principles"
    ],
    prerequisites: [
      "Tailwind CSS installed",
      "Basic HTML knowledge",
      "Understanding of CSS box model"
    ],
    content: {
      theory: `
        Tailwind's utility classes follow consistent naming patterns and spacing scales.
        
        **Spacing System:**
        - Based on 0.25rem (4px) increments
        - Classes: p-4 (padding: 1rem), m-2 (margin: 0.5rem)
        - Directions: t (top), r (right), b (bottom), l (left), x (horizontal), y (vertical)
        
        **Layout Utilities:**
        - Display: block, inline, flex, grid, hidden
        - Flexbox: justify-center, items-center, flex-col
        - Grid: grid-cols-3, gap-4, col-span-2
        - Positioning: relative, absolute, fixed, sticky
      `,
      practice: `
        **Spacing Examples:**
        \`\`\`html
        <!-- Padding and Margin -->
        <div class="p-4 m-2">Padding 1rem, Margin 0.5rem</div>
        <div class="px-6 py-3">Horizontal padding 1.5rem, Vertical padding 0.75rem</div>
        
        <!-- Flexbox Layout -->
        <div class="flex justify-between items-center">
          <div>Left</div>
          <div>Center</div>
          <div>Right</div>
        </div>
        
        <!-- Grid Layout -->
        <div class="grid grid-cols-3 gap-4">
          <div class="col-span-2">Spans 2 columns</div>
          <div>Single column</div>
        </div>
        
        <!-- Responsive Design -->
        <div class="w-full md:w-1/2 lg:w-1/3">
          Responsive width
        </div>
        \`\`\`
      `,
      examples: [
        "Flexbox navigation bar",
        "Grid-based card layout",
        "Responsive sidebar layout",
        "Centered content patterns"
      ],
      exercises: [
        "Create a responsive navigation bar",
        "Build a card grid layout",
        "Design a sidebar with main content",
        "Implement a centered modal overlay"
      ]
    },
    resources: {
      links: [
        "https://tailwindcss.com/docs/spacing",
        "https://tailwindcss.com/docs/flexbox-and-grid",
        "https://tailwindcss.com/docs/responsive-design"
      ],
      tools: [
        "Browser Developer Tools",
        "Tailwind CSS IntelliSense",
        "Flexbox Froggy (learning game)"
      ],
      documentation: [
        "Tailwind Spacing Documentation",
        "Flexbox Guide",
        "CSS Grid Guide"
      ]
    },
    assessment: {
      questions: [
        "How does Tailwind's spacing system work?",
        "What's the difference between justify-center and items-center?",
        "How do you create responsive layouts in Tailwind?",
        "When would you use grid vs flexbox?"
      ],
      tasks: [
        "Create a responsive header with navigation",
        "Build a product card grid",
        "Design a dashboard layout",
        "Implement mobile-first responsive design"
      ]
    }
  },
  {
    id: "tailwind-03",
    title: "Typography and Color System",
    description: "Master Tailwind's typography utilities and color palette system",
    duration: "40 minutes",
    difficulty: "beginner",
    objectives: [
      "Understand Tailwind's typography scale",
      "Master color utilities and opacity",
      "Learn font and text styling options",
      "Apply consistent design systems"
    ],
    prerequisites: [
      "Basic Tailwind utility knowledge",
      "Understanding of CSS typography"
    ],
    content: {
      theory: `
        Tailwind provides a comprehensive system for typography and colors that ensures consistency.
        
        **Typography System:**
        - Font sizes: text-xs to text-9xl
        - Font weights: font-thin to font-black
        - Line heights: leading-none to leading-loose
        - Letter spacing: tracking-tighter to tracking-widest
        
        **Color System:**
        - Color scales: 50 (lightest) to 950 (darkest)
        - Opacity modifiers: /50 for 50% opacity
        - Semantic colors: red, green, blue, etc.
        - Neutral colors: slate, gray, zinc, neutral, stone
      `,
      practice: `
        **Typography Examples:**
        \`\`\`html
        <!-- Headings -->
        <h1 class="text-4xl font-bold text-gray-900">Main Heading</h1>
        <h2 class="text-2xl font-semibold text-gray-700">Subheading</h2>
        
        <!-- Body Text -->
        <p class="text-base leading-relaxed text-gray-600">
          Body text with relaxed line height
        </p>
        
        <!-- Text Styling -->
        <span class="text-sm font-medium uppercase tracking-wide text-blue-600">
          Small caps text
        </span>
        \`\`\`
        
        **Color Examples:**
        \`\`\`html
        <!-- Background Colors -->
        <div class="bg-blue-500 text-white">Blue background</div>
        <div class="bg-red-100 text-red-800">Light red background</div>
        
        <!-- Text Colors with Opacity -->
        <p class="text-gray-900/75">75% opacity text</p>
        
        <!-- Gradients -->
        <div class="bg-gradient-to-r from-purple-500 to-pink-500">
          Gradient background
        </div>
        \`\`\`
      `,
      examples: [
        "Typography hierarchy examples",
        "Color palette demonstrations",
        "Text styling combinations",
        "Gradient and opacity usage"
      ],
      exercises: [
        "Create a typography scale showcase",
        "Design a color palette demo",
        "Build a blog post layout with proper typography",
        "Implement a dark mode color scheme"
      ]
    },
    resources: {
      links: [
        "https://tailwindcss.com/docs/font-size",
        "https://tailwindcss.com/docs/customizing-colors",
        "https://tailwindcss.com/docs/text-color"
      ],
      tools: [
        "Tailwind Color Palette",
        "Typography Scale Calculator",
        "Contrast Checker"
      ],
      documentation: [
        "Tailwind Typography Documentation",
        "Color System Guide",
        "Accessibility Guidelines"
      ]
    },
    assessment: {
      questions: [
        "How does Tailwind's font size scale work?",
        "What's the difference between text-gray-500 and text-gray-500/50?",
        "How do you create consistent typography hierarchies?",
        "What are the benefits of using Tailwind's color system?"
      ],
      tasks: [
        "Create a complete typography system",
        "Design a color scheme for a brand",
        "Build accessible text color combinations",
        "Implement responsive typography"
      ]
    }
  },
  {
    id: "tailwind-04",
    title: "Advanced Customization and Configuration",
    description: "Customize Tailwind with themes, plugins, and advanced configuration options",
    duration: "60 minutes",
    difficulty: "advanced",
    objectives: [
      "Extend Tailwind's default theme",
      "Create custom utility classes",
      "Install and configure plugins",
      "Optimize for production builds"
    ],
    prerequisites: [
      "Solid understanding of Tailwind basics",
      "JavaScript configuration knowledge",
      "CSS preprocessing concepts"
    ],
    content: {
      theory: `
        Tailwind's true power lies in its customization capabilities. You can:
        - Extend the default theme with custom values
        - Add custom utility classes
        - Use plugins for additional functionality
        - Configure for specific design systems
        
        **Configuration Strategies:**
        - Theme extension vs replacement
        - Custom color palettes
        - Typography customization
        - Spacing and sizing modifications
        - Plugin ecosystem integration
      `,
      practice: `
        **Custom Theme Configuration:**
        \`\`\`javascript
        // tailwind.config.js
        module.exports = {
          theme: {
            extend: {
              colors: {
                brand: {
                  50: '#eff6ff',
                  500: '#3b82f6',
                  900: '#1e3a8a',
                },
              },
              fontFamily: {
                sans: ['Inter', 'sans-serif'],
              },
              spacing: {
                '18': '4.5rem',
                '88': '22rem',
              },
            },
          },
          plugins: [
            require('@tailwindcss/forms'),
            require('@tailwindcss/typography'),
          ],
        }
        \`\`\`
        
        **Custom Components:**
        \`\`\`css
        @layer components {
          .btn-primary {
            @apply bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600 transition-colors;
          }
        }
        \`\`\`
        
        **Custom Utilities:**
        \`\`\`css
        @layer utilities {
          .text-shadow {
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
          }
        }
        \`\`\`
      `,
      examples: [
        "Custom color palette implementation",
        "Typography system customization",
        "Plugin integration examples",
        "Component layer usage"
      ],
      exercises: [
        "Create a custom brand color system",
        "Build reusable component classes",
        "Install and configure typography plugin",
        "Optimize build size with purging"
      ]
    },
    resources: {
      links: [
        "https://tailwindcss.com/docs/theme",
        "https://tailwindcss.com/docs/plugins",
        "https://tailwindcss.com/docs/adding-custom-styles"
      ],
      tools: [
        "Tailwind CSS IntelliSense",
        "Headless UI",
        "Tailwind UI Components"
      ],
      documentation: [
        "Theme Configuration Guide",
        "Plugin Development Guide",
        "Performance Optimization"
      ]
    },
    assessment: {
      questions: [
        "When should you extend vs replace theme values?",
        "What are the different CSS layers in Tailwind?",
        "How do plugins extend Tailwind's functionality?",
        "What strategies optimize Tailwind for production?"
      ],
      tasks: [
        "Create a complete custom theme",
        "Build a component library with Tailwind",
        "Integrate multiple plugins effectively",
        "Measure and optimize bundle size"
      ]
    }
  },
  {
    id: "tailwind-05",
    title: "Component Patterns and Best Practices",
    description: "Learn effective patterns for building reusable components with Tailwind",
    duration: "50 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand component composition patterns",
      "Learn when to extract components vs utilities",
      "Master responsive design patterns",
      "Apply accessibility best practices"
    ],
    prerequisites: [
      "Tailwind utility mastery",
      "Component-based thinking",
      "Responsive design understanding"
    ],
    content: {
      theory: `
        Building maintainable UIs with Tailwind requires understanding when and how to:
        - Extract reusable component patterns
        - Balance utility classes with component abstraction
        - Implement consistent design systems
        - Ensure accessibility and responsive behavior
        
        **Component Strategies:**
        - Utility-first for unique designs
        - Component extraction for repeated patterns
        - Variant-based component APIs
        - Composition over inheritance
      `,
      practice: `
        **Button Component Pattern:**
        \`\`\`html
        <!-- Base button -->
        <button class="px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2">
          Base Button
        </button>
        
        <!-- Primary variant -->
        <button class="px-4 py-2 rounded-lg font-medium transition-colors bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Primary Button
        </button>
        \`\`\`
        
        **Card Component Pattern:**
        \`\`\`html
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <img class="w-full h-48 object-cover" src="..." alt="...">
          <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Card Title</h3>
            <p class="text-gray-600 mb-4">Card description text...</p>
            <button class="text-blue-600 hover:text-blue-800 font-medium">
              Read More
            </button>
          </div>
        </div>
        \`\`\`
        
        **Responsive Navigation:**
        \`\`\`html
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <img class="h-8 w-8" src="logo.svg" alt="Logo">
                </div>
                <div class="hidden md:block ml-10">
                  <div class="flex items-baseline space-x-4">
                    <a href="#" class="text-gray-900 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Home</a>
                    <a href="#" class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">About</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
        \`\`\`
      `,
      examples: [
        "Reusable button component variants",
        "Card component with different layouts",
        "Form input component patterns",
        "Navigation component responsive behavior"
      ],
      exercises: [
        "Build a complete button component system",
        "Create responsive card layouts",
        "Design accessible form components",
        "Implement a mobile-first navigation"
      ]
    },
    resources: {
      links: [
        "https://tailwindcss.com/docs/reusing-styles",
        "https://headlessui.com/",
        "https://tailwindui.com/components"
      ],
      tools: [
        "Headless UI",
        "Tailwind UI",
        "Accessibility testing tools"
      ],
      documentation: [
        "Component Design Patterns",
        "Accessibility Guidelines",
        "Responsive Design Best Practices"
      ]
    },
    assessment: {
      questions: [
        "When should you extract a component vs use utilities?",
        "How do you maintain consistency across components?",
        "What makes a component accessible?",
        "How do you handle component variants effectively?"
      ],
      tasks: [
        "Build a complete component library",
        "Implement consistent spacing and typography",
        "Ensure all components are accessible",
        "Create responsive component variants"
      ]
    }
  }
];