import { LessonContent } from './index';

export const gitTerminalLessons: LessonContent[] = [
  {
    id: "git-01",
    title: "Terminal Fundamentals and Navigation",
    description: "Master command line basics and file system navigation",
    duration: "40 minutes",
    difficulty: "beginner",
    objectives: [
      "Navigate the file system using terminal commands",
      "Understand file and directory operations",
      "Learn essential command line shortcuts",
      "Master file permissions and ownership"
    ],
    prerequisites: [
      "Basic computer literacy",
      "Understanding of file systems",
      "Access to terminal/command prompt"
    ],
    content: {
      theory: `
        The terminal (command line interface) is a powerful tool for developers.
        
        **Why Use Terminal:**
        - Faster than GUI for many tasks
        - Automation and scripting capabilities
        - Remote server management
        - Developer tool integration
        
        **Basic Concepts:**
        - Shell: Command interpreter (bash, zsh, etc.)
        - Working Directory: Current location in file system
        - Path: Location of files/directories (absolute vs relative)
        - Commands: Programs that perform specific tasks
      `,
      practice: `
        **Navigation Commands:**
        \`\`\`bash
        # Print working directory
        pwd
        
        # List directory contents
        ls                    # Basic listing
        ls -la               # Detailed listing with hidden files
        ls -lh               # Human-readable file sizes
        ls *.js              # List only JavaScript files
        
        # Change directory
        cd /home/user        # Absolute path
        cd Documents         # Relative path
        cd ..                # Go up one directory
        cd ~                 # Go to home directory
        cd -                 # Go to previous directory
        \`\`\`
        
        **File and Directory Operations:**
        \`\`\`bash
        # Create directories
        mkdir project
        mkdir -p project/src/components    # Create nested directories
        
        # Create files
        touch index.html
        touch src/{app.js,style.css}       # Create multiple files
        
        # Copy files and directories
        cp file.txt backup.txt             # Copy file
        cp -r project project-backup       # Copy directory recursively
        
        # Move/rename files
        mv old-name.txt new-name.txt       # Rename file
        mv file.txt /path/to/destination/  # Move file
        
        # Remove files and directories
        rm file.txt                        # Remove file
        rm -rf directory                   # Remove directory recursively
        rm *.log                          # Remove all .log files
        \`\`\`
        
        **File Content Operations:**
        \`\`\`bash
        # View file contents
        cat file.txt                       # Display entire file
        less file.txt                      # View file page by page
        head -n 10 file.txt               # First 10 lines
        tail -n 10 file.txt               # Last 10 lines
        tail -f log.txt                   # Follow file changes
        
        # Search in files
        grep "search term" file.txt        # Search for text
        grep -r "function" src/            # Recursive search
        grep -i "error" *.log             # Case-insensitive search
        
        # File editing
        nano file.txt                      # Simple text editor
        vim file.txt                       # Advanced text editor
        \`\`\`
        
        **Useful Shortcuts and Tips:**
        \`\`\`bash
        # Command history
        history                            # Show command history
        !!                                # Repeat last command
        !grep                             # Repeat last grep command
        
        # Tab completion
        cd Doc[TAB]                       # Auto-complete to Documents
        
        # Keyboard shortcuts
        Ctrl+C                            # Cancel current command
        Ctrl+L                            # Clear screen
        Ctrl+A                            # Move to beginning of line
        Ctrl+E                            # Move to end of line
        Ctrl+R                            # Search command history
        \`\`\`
        
        **File Permissions:**
        \`\`\`bash
        # View permissions
        ls -l file.txt                     # Shows: -rw-r--r--
        
        # Change permissions
        chmod 755 script.sh                # rwxr-xr-x
        chmod +x script.sh                 # Add execute permission
        chmod -w file.txt                  # Remove write permission
        
        # Change ownership
        chown user:group file.txt          # Change owner and group
        \`\`\`
      `,
      examples: [
        "Navigate to project directory",
        "Create project structure",
        "Search for specific code patterns",
        "Manage file permissions for scripts"
      ],
      exercises: [
        "Create a complete project directory structure",
        "Find all JavaScript files in a project",
        "Set up executable permissions for build scripts",
        "Use grep to find TODO comments in code"
      ]
    },
    resources: {
      links: [
        "https://linuxcommand.org/",
        "https://explainshell.com/",
        "https://www.gnu.org/software/bash/manual/"
      ],
      tools: [
        "Terminal/Command Prompt",
        "Bash/Zsh shell",
        "File managers with terminal integration"
      ],
      documentation: [
        "Bash Manual",
        "Linux Command Reference",
        "Terminal Shortcuts Guide"
      ]
    },
    assessment: {
      questions: [
        "What's the difference between absolute and relative paths?",
        "How do you search for text within files?",
        "What do file permissions mean?",
        "How do you navigate efficiently in terminal?"
      ],
      tasks: [
        "Navigate to a specific directory using both absolute and relative paths",
        "Create a project structure with nested directories",
        "Find and list all files with a specific extension",
        "Change permissions on a script file to make it executable"
      ]
    }
  },
  {
    id: "git-02",
    title: "Git Fundamentals and Repository Management",
    description: "Learn Git basics, repository creation, and fundamental version control concepts",
    duration: "50 minutes",
    difficulty: "beginner",
    objectives: [
      "Understand version control concepts",
      "Initialize and configure Git repositories",
      "Master basic Git workflow (add, commit, status)",
      "Learn to track changes and view history"
    ],
    prerequisites: [
      "Terminal navigation skills",
      "Basic understanding of files and directories",
      "Git installed on system"
    ],
    content: {
      theory: `
        Git is a distributed version control system that tracks changes in files.
        
        **Key Concepts:**
        - Repository (repo): Project folder with Git tracking
        - Working Directory: Your current files
        - Staging Area: Files prepared for commit
        - Commit: Snapshot of your project at a point in time
        - Branch: Independent line of development
        
        **Git Workflow:**
        1. Modify files in working directory
        2. Stage changes (git add)
        3. Commit changes (git commit)
        4. Push to remote repository (git push)
      `,
      practice: `
        **Repository Setup:**
        \`\`\`bash
        # Initialize a new Git repository
        git init
        git init my-project                # Create and initialize directory
        
        # Clone existing repository
        git clone https://github.com/user/repo.git
        git clone https://github.com/user/repo.git my-folder
        
        # Configure Git (first time setup)
        git config --global user.name "Your Name"
        git config --global user.email "your.email@example.com"
        git config --global init.defaultBranch main
        
        # View configuration
        git config --list
        git config user.name
        \`\`\`
        
        **Basic Git Workflow:**
        \`\`\`bash
        # Check repository status
        git status                         # See what's changed
        git status -s                      # Short format
        
        # Add files to staging area
        git add file.txt                   # Add specific file
        git add .                          # Add all files
        git add src/                       # Add directory
        git add *.js                       # Add all JavaScript files
        
        # Commit changes
        git commit -m "Add new feature"    # Commit with message
        git commit -am "Fix bug"           # Add and commit tracked files
        git commit                         # Open editor for message
        
        # View commit history
        git log                            # Full history
        git log --oneline                  # Compact view
        git log --graph                    # Visual branch history
        git log -n 5                       # Last 5 commits
        \`\`\`
        
        **Working with Changes:**
        \`\`\`bash
        # View differences
        git diff                           # Changes in working directory
        git diff --staged                  # Changes in staging area
        git diff HEAD~1                    # Compare with previous commit
        
        # Unstage files
        git reset file.txt                 # Remove from staging area
        git reset                          # Unstage all files
        
        # Discard changes
        git checkout -- file.txt           # Discard working directory changes
        git restore file.txt               # Modern way to discard changes
        git restore --staged file.txt      # Unstage file
        
        # Remove files
        git rm file.txt                    # Remove and stage deletion
        git rm --cached file.txt           # Remove from Git but keep file
        \`\`\`
        
        **Viewing History and Information:**
        \`\`\`bash
        # Show commit details
        git show                           # Latest commit
        git show HEAD~2                    # Two commits ago
        git show abc123                    # Specific commit
        
        # Search commits
        git log --grep="bug fix"           # Search commit messages
        git log --author="John"            # Commits by author
        git log --since="2 weeks ago"      # Recent commits
        git log file.txt                   # History of specific file
        
        # File information
        git blame file.txt                 # Who changed each line
        git log -p file.txt                # Detailed history of file
        \`\`\`
      `,
      examples: [
        "Initialize project with Git",
        "Track changes in development",
        "View project history",
        "Manage staging area effectively"
      ],
      exercises: [
        "Create a new Git repository and make first commit",
        "Practice the add-commit workflow with multiple files",
        "Use git log to explore project history",
        "Experiment with staging and unstaging files"
      ]
    },
    resources: {
      links: [
        "https://git-scm.com/doc",
        "https://learngitbranching.js.org/",
        "https://www.atlassian.com/git/tutorials"
      ],
      tools: [
        "Git CLI",
        "Git GUI clients",
        "VS Code Git integration"
      ],
      documentation: [
        "Git Official Documentation",
        "Pro Git Book",
        "Git Cheat Sheet"
      ]
    },
    assessment: {
      questions: [
        "What's the difference between working directory and staging area?",
        "How do you undo changes in Git?",
        "What makes a good commit message?",
        "How do you view the history of a specific file?"
      ],
      tasks: [
        "Initialize a repository and make several commits",
        "Stage only specific changes from a file",
        "Use git log with different options to explore history",
        "Practice undoing changes at different stages"
      ]
    }
  },
  {
    id: "git-03",
    title: "Branching and Merging Strategies",
    description: "Master Git branching, merging, and collaborative development workflows",
    duration: "60 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand branching concepts and strategies",
      "Create, switch, and manage branches",
      "Master merging and conflict resolution",
      "Learn collaborative Git workflows"
    ],
    prerequisites: [
      "Git fundamentals",
      "Basic commit workflow",
      "Understanding of project development"
    ],
    content: {
      theory: `
        Branches allow parallel development and feature isolation.
        
        **Branching Benefits:**
        - Isolate features and experiments
        - Enable parallel development
        - Maintain stable main branch
        - Facilitate code review process
        
        **Common Branch Types:**
        - main/master: Production-ready code
        - develop: Integration branch
        - feature/*: New features
        - hotfix/*: Critical bug fixes
        - release/*: Release preparation
        
        **Merge Strategies:**
        - Fast-forward: Linear history
        - Three-way merge: Merge commit
        - Squash merge: Combine commits
        - Rebase: Replay commits
      `,
      practice: `
        **Branch Management:**
        \`\`\`bash
        # List branches
        git branch                         # Local branches
        git branch -r                      # Remote branches
        git branch -a                      # All branches
        
        # Create branches
        git branch feature-login           # Create branch
        git checkout -b feature-signup     # Create and switch
        git switch -c feature-dashboard    # Modern syntax
        
        # Switch branches
        git checkout main                  # Switch to main
        git switch feature-login           # Modern syntax
        git checkout -                     # Switch to previous branch
        
        # Delete branches
        git branch -d feature-login        # Delete merged branch
        git branch -D feature-signup       # Force delete
        git push origin --delete feature-old  # Delete remote branch
        \`\`\`
        
        **Merging Workflows:**
        \`\`\`bash
        # Basic merge
        git checkout main
        git merge feature-login            # Merge feature branch
        
        # Merge with commit message
        git merge feature-signup -m "Add user signup feature"
        
        # Squash merge (combine all commits)
        git merge --squash feature-dashboard
        git commit -m "Add dashboard feature"
        
        # No fast-forward merge (always create merge commit)
        git merge --no-ff feature-profile
        \`\`\`
        
        **Conflict Resolution:**
        \`\`\`bash
        # When merge conflicts occur
        git status                         # See conflicted files
        
        # Edit conflicted files to resolve
        # Look for conflict markers:
        # <<<<<<< HEAD
        # Your changes
        # =======
        # Their changes
        # >>>>>>> branch-name
        
        # After resolving conflicts
        git add resolved-file.txt
        git commit                         # Complete the merge
        
        # Abort merge if needed
        git merge --abort
        \`\`\`
        
        **Rebasing (Alternative to Merging):**
        \`\`\`bash
        # Rebase current branch onto main
        git rebase main
        
        # Interactive rebase (edit history)
        git rebase -i HEAD~3               # Last 3 commits
        git rebase -i main                 # Rebase onto main
        
        # During rebase conflicts
        git status                         # See conflicts
        # Resolve conflicts, then:
        git add resolved-file.txt
        git rebase --continue
        
        # Abort rebase if needed
        git rebase --abort
        \`\`\`
        
        **Feature Branch Workflow:**
        \`\`\`bash
        # Start new feature
        git checkout main
        git pull origin main               # Get latest changes
        git checkout -b feature-user-auth
        
        # Work on feature
        git add .
        git commit -m "Add login form"
        git add .
        git commit -m "Add authentication logic"
        
        # Push feature branch
        git push -u origin feature-user-auth
        
        # When feature is complete
        git checkout main
        git pull origin main               # Get latest changes
        git merge feature-user-auth        # Merge feature
        git push origin main               # Push to remote
        git branch -d feature-user-auth    # Clean up local branch
        \`\`\`
      `,
      examples: [
        "Feature branch development",
        "Hotfix workflow",
        "Merge conflict resolution",
        "Code review with branches"
      ],
      exercises: [
        "Create feature branch and merge back to main",
        "Practice resolving merge conflicts",
        "Use interactive rebase to clean up commits",
        "Implement a complete feature branch workflow"
      ]
    },
    resources: {
      links: [
        "https://nvie.com/posts/a-successful-git-branching-model/",
        "https://www.atlassian.com/git/tutorials/using-branches",
        "https://docs.github.com/en/github/collaborating-with-pull-requests"
      ],
      tools: [
        "Git CLI",
        "Merge tools (VS Code, GitKraken)",
        "GitHub/GitLab for pull requests"
      ],
      documentation: [
        "Git Branching Documentation",
        "Merge vs Rebase Guide",
        "Conflict Resolution Strategies"
      ]
    },
    assessment: {
      questions: [
        "When should you use branching?",
        "What's the difference between merge and rebase?",
        "How do you resolve merge conflicts?",
        "What makes a good branching strategy?"
      ],
      tasks: [
        "Create and merge a feature branch",
        "Resolve a merge conflict manually",
        "Use interactive rebase to squash commits",
        "Implement a complete feature using branch workflow"
      ]
    }
  },
  {
    id: "git-04",
    title: "Remote Repositories and Collaboration",
    description: "Learn to work with remote repositories, GitHub, and team collaboration",
    duration: "55 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand remote repository concepts",
      "Master push, pull, and fetch operations",
      "Learn GitHub workflow and pull requests",
      "Handle collaborative development scenarios"
    ],
    prerequisites: [
      "Git branching knowledge",
      "Basic understanding of web platforms",
      "GitHub account (recommended)"
    ],
    content: {
      theory: `
        Remote repositories enable collaboration and backup.
        
        **Remote Concepts:**
        - Origin: Default remote repository
        - Upstream: Original repository (for forks)
        - Fork: Personal copy of someone else's repository
        - Pull Request: Propose changes to repository
        - Clone: Local copy of remote repository
        
        **Collaboration Workflows:**
        - Centralized: Single shared repository
        - Fork and Pull: Fork, modify, pull request
        - Feature Branch: Branches for features
        - Gitflow: Structured branching model
      `,
      practice: `
        **Remote Repository Setup:**
        \`\`\`bash
        # Add remote repository
        git remote add origin https://github.com/user/repo.git
        git remote add upstream https://github.com/original/repo.git
        
        # View remotes
        git remote -v                      # Show remote URLs
        git remote show origin             # Detailed remote info
        
        # Change remote URL
        git remote set-url origin https://github.com/user/new-repo.git
        
        # Remove remote
        git remote remove old-remote
        \`\`\`
        
        **Push and Pull Operations:**
        \`\`\`bash
        # Push to remote
        git push origin main               # Push main branch
        git push -u origin feature-branch # Push and set upstream
        git push --all                     # Push all branches
        git push --tags                    # Push tags
        
        # Pull from remote
        git pull origin main               # Fetch and merge
        git pull --rebase origin main     # Fetch and rebase
        
        # Fetch without merging
        git fetch origin                   # Fetch all branches
        git fetch origin main             # Fetch specific branch
        \`\`\`
        
        **Working with Forks:**
        \`\`\`bash
        # Fork workflow
        # 1. Fork repository on GitHub
        # 2. Clone your fork
        git clone https://github.com/yourusername/repo.git
        cd repo
        
        # 3. Add upstream remote
        git remote add upstream https://github.com/original/repo.git
        
        # 4. Keep fork updated
        git fetch upstream
        git checkout main
        git merge upstream/main
        git push origin main
        
        # 5. Create feature branch
        git checkout -b new-feature
        # Make changes and commit
        git push origin new-feature
        # Create pull request on GitHub
        \`\`\`
        
        **Handling Remote Changes:**
        \`\`\`bash
        # When remote has new commits
        git status                         # Check if behind
        git pull origin main               # Get latest changes
        
        # If you have local commits
        git pull --rebase origin main     # Rebase local commits
        
        # Force push (use carefully!)
        git push --force-with-lease origin feature-branch
        \`\`\`
        
        **GitHub Workflow:**
        \`\`\`bash
        # Complete GitHub workflow
        # 1. Create issue or pick existing one
        # 2. Create feature branch
        git checkout -b fix-issue-123
        
        # 3. Make changes and commit
        git add .
        git commit -m "Fix issue #123: Update validation logic"
        
        # 4. Push branch
        git push -u origin fix-issue-123
        
        # 5. Create pull request on GitHub
        # 6. Code review and discussion
        # 7. Merge pull request
        # 8. Delete feature branch
        git checkout main
        git pull origin main
        git branch -d fix-issue-123
        git push origin --delete fix-issue-123
        \`\`\`
        
        **Tagging and Releases:**
        \`\`\`bash
        # Create tags
        git tag v1.0.0                     # Lightweight tag
        git tag -a v1.0.0 -m "Version 1.0.0"  # Annotated tag
        
        # Push tags
        git push origin v1.0.0             # Push specific tag
        git push origin --tags             # Push all tags
        
        # List tags
        git tag                            # List all tags
        git tag -l "v1.*"                  # List tags matching pattern
        
        # Delete tags
        git tag -d v1.0.0                  # Delete local tag
        git push origin --delete v1.0.0    # Delete remote tag
        \`\`\`
      `,
      examples: [
        "Fork and contribute to open source project",
        "Collaborate on team project",
        "Handle merge conflicts in pull requests",
        "Release management with tags"
      ],
      exercises: [
        "Fork a repository and create a pull request",
        "Collaborate with a teammate on shared repository",
        "Practice keeping fork synchronized with upstream",
        "Create and manage releases with tags"
      ]
    },
    resources: {
      links: [
        "https://docs.github.com/en/get-started",
        "https://guides.github.com/introduction/flow/",
        "https://www.atlassian.com/git/tutorials/syncing"
      ],
      tools: [
        "GitHub/GitLab/Bitbucket",
        "GitHub CLI",
        "Git GUI clients"
      ],
      documentation: [
        "GitHub Documentation",
        "Git Remote Documentation",
        "Pull Request Best Practices"
      ]
    },
    assessment: {
      questions: [
        "What's the difference between fetch and pull?",
        "How do you keep a fork synchronized?",
        "What makes a good pull request?",
        "When should you use force push?"
      ],
      tasks: [
        "Fork a repository and contribute a change",
        "Collaborate on a shared repository with branches",
        "Handle a merge conflict in a pull request",
        "Create a release with proper tagging"
      ]
    }
  },
  {
    id: "git-05",
    title: "Advanced Git Techniques and Best Practices",
    description: "Master advanced Git features, troubleshooting, and professional workflows",
    duration: "65 minutes",
    difficulty: "advanced",
    objectives: [
      "Learn advanced Git commands and techniques",
      "Master Git troubleshooting and recovery",
      "Understand professional Git workflows",
      "Implement Git best practices and conventions"
    ],
    prerequisites: [
      "Solid Git fundamentals",
      "Experience with branching and merging",
      "Remote repository knowledge"
    ],
    content: {
      theory: `
        Advanced Git techniques for professional development.
        
        **Advanced Concepts:**
        - Git hooks: Automated scripts
        - Submodules: Nested repositories
        - Worktrees: Multiple working directories
        - Reflog: Reference logs for recovery
        - Bisect: Binary search for bugs
        
        **Professional Practices:**
        - Conventional commits
        - Semantic versioning
        - Code review processes
        - Continuous integration
        - Release management
      `,
      practice: `
        **Advanced History Manipulation:**
        \`\`\`bash
        # Interactive rebase for history editing
        git rebase -i HEAD~5               # Edit last 5 commits
        # Commands: pick, reword, edit, squash, fixup, drop
        
        # Cherry-pick commits
        git cherry-pick abc123             # Apply specific commit
        git cherry-pick abc123..def456     # Range of commits
        
        # Reset to previous state
        git reset --soft HEAD~1            # Keep changes staged
        git reset --mixed HEAD~1           # Keep changes unstaged
        git reset --hard HEAD~1            # Discard changes
        
        # Reflog for recovery
        git reflog                         # Show reference history
        git reset --hard HEAD@{2}          # Reset to previous state
        \`\`\`
        
        **Stashing Changes:**
        \`\`\`bash
        # Stash current changes
        git stash                          # Stash with default message
        git stash save "Work in progress"  # Stash with message
        git stash -u                       # Include untracked files
        
        # Manage stashes
        git stash list                     # List all stashes
        git stash show stash@{0}           # Show stash contents
        git stash apply                    # Apply latest stash
        git stash apply stash@{1}          # Apply specific stash
        git stash pop                      # Apply and remove stash
        git stash drop stash@{0}           # Delete specific stash
        git stash clear                    # Delete all stashes
        \`\`\`
        
        **Git Hooks:**
        \`\`\`bash
        # Pre-commit hook example (.git/hooks/pre-commit)
        #!/bin/sh
        # Run tests before commit
        npm test
        if [ $? -ne 0 ]; then
          echo "Tests failed. Commit aborted."
          exit 1
        fi
        
        # Make hook executable
        chmod +x .git/hooks/pre-commit
        
        # Commit message hook (.git/hooks/commit-msg)
        #!/bin/sh
        # Validate commit message format
        commit_regex='^(feat|fix|docs|style|refactor|test|chore)(\(.+\))?: .{1,50}'
        if ! grep -qE "$commit_regex" "$1"; then
          echo "Invalid commit message format!"
          echo "Use: type(scope): description"
          exit 1
        fi
        \`\`\`
        
        **Debugging with Git:**
        \`\`\`bash
        # Binary search for bugs
        git bisect start
        git bisect bad                     # Current commit is bad
        git bisect good v1.0.0             # Known good commit
        # Git will checkout middle commit
        # Test and mark as good or bad
        git bisect good                    # or git bisect bad
        # Repeat until bug is found
        git bisect reset                   # Return to original state
        
        # Blame and annotation
        git blame file.txt                 # Who changed each line
        git blame -L 10,20 file.txt        # Specific line range
        git annotate file.txt              # Alternative to blame
        \`\`\`
        
        **Submodules:**
        \`\`\`bash
        # Add submodule
        git submodule add https://github.com/user/library.git lib
        
        # Clone repository with submodules
        git clone --recursive https://github.com/user/project.git
        
        # Initialize submodules in existing clone
        git submodule init
        git submodule update
        
        # Update submodules
        git submodule update --remote
        
        # Remove submodule
        git submodule deinit lib
        git rm lib
        \`\`\`
        
        **Professional Commit Messages:**
        \`\`\`bash
        # Conventional commit format
        git commit -m "feat(auth): add OAuth2 integration
        
        - Implement Google OAuth2 provider
        - Add user session management
        - Update authentication middleware
        
        Closes #123"
        
        # Types: feat, fix, docs, style, refactor, test, chore
        # Examples:
        git commit -m "fix(api): handle null response in user endpoint"
        git commit -m "docs(readme): update installation instructions"
        git commit -m "refactor(utils): extract validation functions"
        \`\`\`
        
        **Git Aliases for Productivity:**
        \`\`\`bash
        # Set up useful aliases
        git config --global alias.st status
        git config --global alias.co checkout
        git config --global alias.br branch
        git config --global alias.ci commit
        git config --global alias.unstage 'reset HEAD --'
        git config --global alias.last 'log -1 HEAD'
        git config --global alias.visual '!gitk'
        git config --global alias.lg "log --oneline --graph --decorate --all"
        
        # Use aliases
        git st                             # Same as git status
        git lg                             # Pretty log graph
        \`\`\`
      `,
      examples: [
        "Set up pre-commit hooks for code quality",
        "Use git bisect to find regression",
        "Manage complex project with submodules",
        "Implement conventional commit workflow"
      ],
      exercises: [
        "Create custom Git hooks for your workflow",
        "Practice advanced history manipulation safely",
        "Set up a professional commit message template",
        "Use git bisect to find a bug in project history"
      ]
    },
    resources: {
      links: [
        "https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks",
        "https://www.conventionalcommits.org/",
        "https://semver.org/"
      ],
      tools: [
        "Git hooks",
        "Commitizen",
        "Husky (Git hooks for Node.js)",
        "GitKraken or SourceTree"
      ],
      documentation: [
        "Git Hooks Documentation",
        "Git Internals Guide",
        "Professional Git Workflows"
      ]
    },
    assessment: {
      questions: [
        "How do Git hooks improve development workflow?",
        "When would you use git bisect?",
        "What are the benefits of conventional commits?",
        "How do you recover from Git mistakes?"
      ],
      tasks: [
        "Set up a complete Git workflow with hooks",
        "Practice recovering from various Git mistakes",
        "Implement conventional commits in a project",
        "Use advanced Git features to solve complex scenarios"
      ]
    }
  }
];