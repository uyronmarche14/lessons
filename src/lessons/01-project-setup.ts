import { LessonContent } from './index';

export const projectSetupLessons: LessonContent[] = [
  {
    id: "setup-01",
    title: "Development Environment Setup",
    description: "Configure your development environment with essential tools and software",
    duration: "45 minutes",
    difficulty: "beginner",
    objectives: [
      "Install and configure Node.js and npm",
      "Set up a code editor with essential extensions",
      "Configure terminal and shell environment",
      "Understand package managers (npm, yarn, pnpm)"
    ],
    prerequisites: [
      "Basic computer literacy",
      "Administrative access to your computer"
    ],
    content: {
      theory: `
        A proper development environment is the foundation of efficient web development. 
        This lesson covers the essential tools and configurations needed to start building modern web applications.
        
        **Key Components:**
        - Node.js: JavaScript runtime for server-side development
        - Package Managers: Tools for managing project dependencies
        - Code Editor: Your primary development interface
        - Terminal: Command-line interface for development tasks
      `,
      practice: `
        **Step 1: Install Node.js**
        1. Visit nodejs.org and download the LTS version
        2. Run the installer and follow the setup wizard
        3. Verify installation: \`node --version\` and \`npm --version\`
        
        **Step 2: Configure Code Editor (VS Code)**
        1. Download and install Visual Studio Code
        2. Install essential extensions:
           - ES7+ React/Redux/React-Native snippets
           - Tailwind CSS IntelliSense
           - Prettier - Code formatter
           - Auto Rename Tag
           - Bracket Pair Colorizer
        
        **Step 3: Terminal Setup**
        1. Configure your default terminal
        2. Install Git if not already present
        3. Set up basic Git configuration
      `,
      examples: [
        "Node.js installation verification commands",
        "VS Code extension installation process",
        "Terminal configuration examples",
        "Git initial setup commands"
      ],
      exercises: [
        "Install Node.js and verify the installation",
        "Set up VS Code with recommended extensions",
        "Configure Git with your name and email",
        "Create a test project and initialize npm"
      ]
    },
    resources: {
      links: [
        "https://nodejs.org/",
        "https://code.visualstudio.com/",
        "https://git-scm.com/",
        "https://docs.npmjs.com/"
      ],
      tools: [
        "Node.js",
        "Visual Studio Code",
        "Git",
        "Terminal/Command Prompt"
      ],
      documentation: [
        "Node.js Documentation",
        "VS Code User Guide",
        "Git Documentation",
        "npm Documentation"
      ]
    },
    assessment: {
      questions: [
        "What is the difference between Node.js and npm?",
        "Why do we need a package manager?",
        "What are the benefits of using a code editor like VS Code?",
        "How do you verify that Node.js is properly installed?"
      ],
      tasks: [
        "Create a new directory and initialize it as an npm project",
        "Install a package using npm and explain what happened",
        "Configure VS Code settings for your preferences",
        "Set up a basic Git repository"
      ]
    }
  },
  {
    id: "setup-02",
    title: "Project Initialization and Structure",
    description: "Learn to create and organize modern web development projects",
    duration: "30 minutes",
    difficulty: "beginner",
    objectives: [
      "Initialize a new project with proper structure",
      "Understand modern project organization patterns",
      "Configure package.json and dependencies",
      "Set up development scripts and workflows"
    ],
    prerequisites: [
      "Node.js and npm installed",
      "Basic understanding of file systems"
    ],
    content: {
      theory: `
        Project structure is crucial for maintainability and scalability. 
        Modern web projects follow established patterns that make development more efficient.
        
        **Common Project Structure:**
        - src/: Source code directory
        - public/: Static assets
        - package.json: Project configuration and dependencies
        - README.md: Project documentation
        - .gitignore: Git ignore patterns
      `,
      practice: `
        **Step 1: Create Project Directory**
        \`\`\`bash
        mkdir my-web-project
        cd my-web-project
        \`\`\`
        
        **Step 2: Initialize npm Project**
        \`\`\`bash
        npm init -y
        \`\`\`
        
        **Step 3: Create Basic Structure**
        \`\`\`bash
        mkdir src public
        touch src/index.js public/index.html
        touch README.md .gitignore
        \`\`\`
        
        **Step 4: Configure package.json**
        Add scripts for development workflow
      `,
      examples: [
        "Standard project directory structure",
        "package.json configuration examples",
        "Common .gitignore patterns",
        "Development script configurations"
      ],
      exercises: [
        "Create a new project with proper structure",
        "Configure package.json with custom scripts",
        "Set up .gitignore for web development",
        "Initialize Git repository and make first commit"
      ]
    },
    resources: {
      links: [
        "https://docs.npmjs.com/cli/v8/commands/npm-init",
        "https://github.com/github/gitignore",
        "https://semver.org/"
      ],
      tools: [
        "npm",
        "Git",
        "File system"
      ],
      documentation: [
        "npm CLI Documentation",
        "Git Documentation",
        "Semantic Versioning"
      ]
    },
    assessment: {
      questions: [
        "What is the purpose of package.json?",
        "Why is project structure important?",
        "What should be included in .gitignore?",
        "How do npm scripts improve development workflow?"
      ],
      tasks: [
        "Create a project with at least 5 directories",
        "Configure package.json with 3 custom scripts",
        "Set up .gitignore with appropriate patterns",
        "Document your project structure in README.md"
      ]
    }
  },
  {
    id: "setup-03",
    title: "Modern Build Tools and Bundlers",
    description: "Understand and configure modern build tools like Vite, Webpack, and Parcel",
    duration: "60 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand the role of build tools in modern development",
      "Configure Vite for fast development",
      "Learn about bundling and optimization",
      "Set up hot module replacement and dev server"
    ],
    prerequisites: [
      "Project initialization knowledge",
      "Basic understanding of JavaScript modules"
    ],
    content: {
      theory: `
        Build tools are essential for modern web development. They handle:
        - Module bundling and dependency resolution
        - Code transformation (TypeScript, JSX, etc.)
        - Asset optimization and minification
        - Development server with hot reload
        - Production build optimization
        
        **Popular Build Tools:**
        - Vite: Fast build tool with instant server start
        - Webpack: Powerful and configurable bundler
        - Parcel: Zero-configuration build tool
        - Rollup: Optimized for libraries
      `,
      practice: `
        **Setting up Vite:**
        \`\`\`bash
        npm create vite@latest my-app -- --template vanilla
        cd my-app
        npm install
        npm run dev
        \`\`\`
        
        **Vite Configuration (vite.config.js):**
        \`\`\`javascript
        import { defineConfig } from 'vite'
        
        export default defineConfig({
          server: {
            port: 3000,
            open: true
          },
          build: {
            outDir: 'dist',
            sourcemap: true
          }
        })
        \`\`\`
        
        **Understanding the Build Process:**
        - Development: Fast rebuilds with HMR
        - Production: Optimized bundles with minification
      `,
      examples: [
        "Vite project setup and configuration",
        "Development vs production builds",
        "Hot module replacement in action",
        "Bundle analysis and optimization"
      ],
      exercises: [
        "Create a Vite project and explore the structure",
        "Configure custom build settings",
        "Add CSS preprocessing with Sass",
        "Set up environment variables"
      ]
    },
    resources: {
      links: [
        "https://vitejs.dev/",
        "https://webpack.js.org/",
        "https://parceljs.org/"
      ],
      tools: [
        "Vite",
        "Webpack",
        "Parcel",
        "Rollup"
      ],
      documentation: [
        "Vite Documentation",
        "Webpack Documentation",
        "Modern JavaScript Modules"
      ]
    },
    assessment: {
      questions: [
        "What problems do build tools solve?",
        "What is hot module replacement?",
        "When would you choose Vite over Webpack?",
        "What happens during a production build?"
      ],
      tasks: [
        "Set up a Vite project with custom configuration",
        "Compare build times between development and production",
        "Configure environment variables for different stages",
        "Analyze bundle size and identify optimization opportunities"
      ]
    }
  },
  {
    id: "setup-04",
    title: "Package Management and Dependencies",
    description: "Master dependency management with npm, yarn, and pnpm",
    duration: "45 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand semantic versioning and dependency ranges",
      "Learn the differences between npm, yarn, and pnpm",
      "Manage development vs production dependencies",
      "Handle dependency conflicts and security issues"
    ],
    prerequisites: [
      "Basic npm knowledge",
      "Understanding of package.json"
    ],
    content: {
      theory: `
        Package management is crucial for modern web development. Understanding how to:
        - Install and manage dependencies
        - Handle version conflicts
        - Optimize for performance and security
        - Choose the right package manager
        
        **Semantic Versioning (SemVer):**
        - MAJOR.MINOR.PATCH (e.g., 1.2.3)
        - ^ allows minor updates (^1.2.3 → 1.x.x)
        - ~ allows patch updates (~1.2.3 → 1.2.x)
        - Exact version (1.2.3)
      `,
      practice: `
        **Installing Dependencies:**
        \`\`\`bash
        # Production dependency
        npm install lodash
        
        # Development dependency
        npm install --save-dev eslint
        
        # Global installation
        npm install -g create-react-app
        \`\`\`
        
        **Package Manager Comparison:**
        \`\`\`bash
        # npm
        npm install
        
        # yarn
        yarn install
        
        # pnpm (faster, disk efficient)
        pnpm install
        \`\`\`
        
        **Dependency Management:**
        \`\`\`bash
        # Check outdated packages
        npm outdated
        
        # Update packages
        npm update
        
        # Audit security vulnerabilities
        npm audit
        npm audit fix
        \`\`\`
      `,
      examples: [
        "Installing different types of dependencies",
        "Version range specifications",
        "Lock file differences (package-lock.json vs yarn.lock)",
        "Security audit and fixes"
      ],
      exercises: [
        "Install a mix of production and development dependencies",
        "Experiment with different version ranges",
        "Compare installation speeds between package managers",
        "Resolve a dependency conflict scenario"
      ]
    },
    resources: {
      links: [
        "https://semver.org/",
        "https://docs.npmjs.com/",
        "https://yarnpkg.com/",
        "https://pnpm.io/"
      ],
      tools: [
        "npm",
        "yarn",
        "pnpm",
        "npm audit"
      ],
      documentation: [
        "npm Documentation",
        "Yarn Documentation",
        "pnpm Documentation",
        "Semantic Versioning Specification"
      ]
    },
    assessment: {
      questions: [
        "What is the difference between ^ and ~ in version ranges?",
        "When should you use devDependencies vs dependencies?",
        "What are the advantages of pnpm over npm?",
        "How do you handle security vulnerabilities in dependencies?"
      ],
      tasks: [
        "Create a project with both prod and dev dependencies",
        "Demonstrate version range behavior",
        "Compare package manager performance",
        "Fix security vulnerabilities in a sample project"
      ]
    }
  }
];