import { LessonContent } from './index';

export const reactProjectLessons: LessonContent[] = [
  {
    id: "react-01",
    title: "React Fundamentals and JSX",
    description: "Learn React basics, JSX syntax, and component fundamentals",
    duration: "45 minutes",
    difficulty: "beginner",
    objectives: [
      "Understand React's component-based architecture",
      "Master JSX syntax and expressions",
      "Create functional components",
      "Learn about props and component composition"
    ],
    prerequisites: [
      "JavaScript ES6+ knowledge",
      "HTML and CSS basics",
      "Node.js development environment"
    ],
    content: {
      theory: `
        React is a JavaScript library for building user interfaces based on components.
        
        **Key Concepts:**
        - Components: Reusable pieces of UI
        - JSX: JavaScript XML syntax extension
        - Props: Data passed to components
        - Virtual DOM: React's efficient rendering system
        
        **Component Types:**
        - Functional Components (modern approach)
        - Class Components (legacy, still used)
        
        **JSX Rules:**
        - Must return single parent element
        - Use className instead of class
        - Self-closing tags must end with />
        - JavaScript expressions in curly braces {}
      `,
      practice: `
        **Creating Your First Component:**
        \`\`\`jsx
        // Welcome.jsx
        function Welcome({ name, age }) {
          return (
            <div className="welcome-container">
              <h1>Hello, {name}!</h1>
              <p>You are {age} years old.</p>
            </div>
          );
        }
        
        export default Welcome;
        \`\`\`
        
        **Using Components:**
        \`\`\`jsx
        // App.jsx
        import Welcome from './Welcome';
        
        function App() {
          return (
            <div className="app">
              <Welcome name="Alice" age={25} />
              <Welcome name="Bob" age={30} />
            </div>
          );
        }
        
        export default App;
        \`\`\`
        
        **JSX Expressions:**
        \`\`\`jsx
        function UserCard({ user }) {
          const isOnline = user.status === 'online';
          
          return (
            <div className={isOnline ? 'user-online' : 'user-offline'}>
              <img src={user.avatar} alt={user.name} />
              <h3>{user.name}</h3>
              {isOnline && <span className="status">Online</span>}
              <p>Joined: {new Date(user.joinDate).toLocaleDateString()}</p>
            </div>
          );
        }
        \`\`\`
      `,
      examples: [
        "Simple greeting component",
        "User profile card",
        "Product listing component",
        "Navigation menu component"
      ],
      exercises: [
        "Create a PersonCard component with props",
        "Build a ProductCard with conditional rendering",
        "Make a Header component with navigation",
        "Design a Footer component with links"
      ]
    },
    resources: {
      links: [
        "https://react.dev/learn",
        "https://react.dev/reference/react",
        "https://react.dev/learn/writing-markup-with-jsx"
      ],
      tools: [
        "React Developer Tools",
        "Vite React Template",
        "ES7+ React Snippets"
      ],
      documentation: [
        "React Documentation",
        "JSX Documentation",
        "Component Props Guide"
      ]
    },
    assessment: {
      questions: [
        "What is the difference between props and state?",
        "Why do we use JSX instead of regular JavaScript?",
        "How do you pass data between components?",
        "What are the rules for JSX syntax?"
      ],
      tasks: [
        "Create a component that accepts and displays props",
        "Build a component with conditional rendering",
        "Compose multiple components together",
        "Handle different data types in props"
      ]
    }
  },
  {
    id: "react-02",
    title: "State Management with useState Hook",
    description: "Learn to manage component state using the useState hook",
    duration: "50 minutes",
    difficulty: "beginner",
    objectives: [
      "Understand React state concept",
      "Master the useState hook",
      "Handle form inputs and user interactions",
      "Learn state update patterns"
    ],
    prerequisites: [
      "React component basics",
      "JavaScript functions and arrays",
      "Event handling concepts"
    ],
    content: {
      theory: `
        State allows components to remember and update information over time.
        
        **useState Hook:**
        - Returns current state value and setter function
        - State updates trigger re-renders
        - State is local to component instance
        - State updates are asynchronous
        
        **State Update Patterns:**
        - Direct updates for primitives
        - Functional updates for complex logic
        - Immutable updates for objects/arrays
        - Batching multiple state updates
      `,
      practice: `
        **Basic Counter Example:**
        \`\`\`jsx
        import { useState } from 'react';
        
        function Counter() {
          const [count, setCount] = useState(0);
          
          return (
            <div>
              <p>Count: {count}</p>
              <button onClick={() => setCount(count + 1)}>
                Increment
              </button>
              <button onClick={() => setCount(count - 1)}>
                Decrement
              </button>
              <button onClick={() => setCount(0)}>
                Reset
              </button>
            </div>
          );
        }
        \`\`\`
        
        **Form Input Handling:**
        \`\`\`jsx
        function ContactForm() {
          const [formData, setFormData] = useState({
            name: '',
            email: '',
            message: ''
          });
          
          const handleInputChange = (e) => {
            const { name, value } = e.target;
            setFormData(prev => ({
              ...prev,
              [name]: value
            }));
          };
          
          const handleSubmit = (e) => {
            e.preventDefault();
            console.log('Form submitted:', formData);
          };
          
          return (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your email"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your message"
              />
              <button type="submit">Send Message</button>
            </form>
          );
        }
        \`\`\`
        
        **Todo List Example:**
        \`\`\`jsx
        function TodoList() {
          const [todos, setTodos] = useState([]);
          const [inputValue, setInputValue] = useState('');
          
          const addTodo = () => {
            if (inputValue.trim()) {
              setTodos(prev => [...prev, {
                id: Date.now(),
                text: inputValue,
                completed: false
              }]);
              setInputValue('');
            }
          };
          
          const toggleTodo = (id) => {
            setTodos(prev => prev.map(todo =>
              todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ));
          };
          
          const deleteTodo = (id) => {
            setTodos(prev => prev.filter(todo => todo.id !== id));
          };
          
          return (
            <div>
              <div>
                <input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Add a todo"
                />
                <button onClick={addTodo}>Add</button>
              </div>
              <ul>
                {todos.map(todo => (
                  <li key={todo.id}>
                    <span
                      style={{
                        textDecoration: todo.completed ? 'line-through' : 'none'
                      }}
                      onClick={() => toggleTodo(todo.id)}
                    >
                      {todo.text}
                    </span>
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        \`\`\`
      `,
      examples: [
        "Interactive counter component",
        "Form with controlled inputs",
        "Todo list with CRUD operations",
        "Toggle visibility component"
      ],
      exercises: [
        "Build a calculator with useState",
        "Create a shopping cart component",
        "Make an image gallery with navigation",
        "Design a multi-step form wizard"
      ]
    },
    resources: {
      links: [
        "https://react.dev/reference/react/useState",
        "https://react.dev/learn/state-a-components-memory",
        "https://react.dev/learn/responding-to-events"
      ],
      tools: [
        "React Developer Tools",
        "Browser Console",
        "State debugging tools"
      ],
      documentation: [
        "useState Hook Documentation",
        "Event Handling Guide",
        "Form Handling Patterns"
      ]
    },
    assessment: {
      questions: [
        "When does a component re-render?",
        "Why should state updates be immutable?",
        "How do you handle form inputs in React?",
        "What's the difference between state and props?"
      ],
      tasks: [
        "Create a component with multiple state variables",
        "Build a form with validation",
        "Implement a list with add/remove functionality",
        "Handle complex state objects properly"
      ]
    }
  },
  {
    id: "react-03",
    title: "Effects and Side Effects with useEffect",
    description: "Master the useEffect hook for handling side effects and lifecycle events",
    duration: "55 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand side effects in React",
      "Master useEffect hook patterns",
      "Handle API calls and data fetching",
      "Learn cleanup and dependency management"
    ],
    prerequisites: [
      "useState hook mastery",
      "JavaScript Promises and async/await",
      "Basic API concepts"
    ],
    content: {
      theory: `
        useEffect handles side effects in functional components.
        
        **Side Effects Include:**
        - API calls and data fetching
        - DOM manipulation
        - Timers and intervals
        - Subscriptions and event listeners
        
        **useEffect Patterns:**
        - No dependency array: runs after every render
        - Empty dependency array []: runs once after mount
        - With dependencies [dep1, dep2]: runs when dependencies change
        - Cleanup function: prevents memory leaks
      `,
      practice: `
        **Basic useEffect:**
        \`\`\`jsx
        import { useState, useEffect } from 'react';
        
        function DocumentTitle() {
          const [count, setCount] = useState(0);
          
          // Update document title on every render
          useEffect(() => {
            document.title = \`Count: \${count}\`;
          });
          
          return (
            <div>
              <p>Count: {count}</p>
              <button onClick={() => setCount(count + 1)}>
                Increment
              </button>
            </div>
          );
        }
        \`\`\`
        
        **Data Fetching:**
        \`\`\`jsx
        function UserProfile({ userId }) {
          const [user, setUser] = useState(null);
          const [loading, setLoading] = useState(true);
          const [error, setError] = useState(null);
          
          useEffect(() => {
            const fetchUser = async () => {
              try {
                setLoading(true);
                const response = await fetch(\`/api/users/\${userId}\`);
                if (!response.ok) {
                  throw new Error('Failed to fetch user');
                }
                const userData = await response.json();
                setUser(userData);
              } catch (err) {
                setError(err.message);
              } finally {
                setLoading(false);
              }
            };
            
            fetchUser();
          }, [userId]); // Re-run when userId changes
          
          if (loading) return <div>Loading...</div>;
          if (error) return <div>Error: {error}</div>;
          if (!user) return <div>User not found</div>;
          
          return (
            <div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          );
        }
        \`\`\`
        
        **Cleanup Example:**
        \`\`\`jsx
        function Timer() {
          const [seconds, setSeconds] = useState(0);
          
          useEffect(() => {
            const interval = setInterval(() => {
              setSeconds(prev => prev + 1);
            }, 1000);
            
            // Cleanup function
            return () => {
              clearInterval(interval);
            };
          }, []); // Empty dependency array - run once
          
          return <div>Timer: {seconds} seconds</div>;
        }
        \`\`\`
        
        **Window Event Listener:**
        \`\`\`jsx
        function WindowSize() {
          const [windowSize, setWindowSize] = useState({
            width: window.innerWidth,
            height: window.innerHeight
          });
          
          useEffect(() => {
            const handleResize = () => {
              setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
              });
            };
            
            window.addEventListener('resize', handleResize);
            
            return () => {
              window.removeEventListener('resize', handleResize);
            };
          }, []);
          
          return (
            <div>
              Window size: {windowSize.width} x {windowSize.height}
            </div>
          );
        }
        \`\`\`
      `,
      examples: [
        "API data fetching with loading states",
        "Timer and interval management",
        "Event listener setup and cleanup",
        "Local storage synchronization"
      ],
      exercises: [
        "Build a weather app with API integration",
        "Create a real-time clock component",
        "Implement infinite scroll with useEffect",
        "Build a search component with debouncing"
      ]
    },
    resources: {
      links: [
        "https://react.dev/reference/react/useEffect",
        "https://react.dev/learn/synchronizing-with-effects",
        "https://react.dev/learn/you-might-not-need-an-effect"
      ],
      tools: [
        "React Developer Tools",
        "Network tab for API debugging",
        "Performance profiler"
      ],
      documentation: [
        "useEffect Documentation",
        "Effect Cleanup Guide",
        "Data Fetching Patterns"
      ]
    },
    assessment: {
      questions: [
        "When should you use useEffect?",
        "Why is cleanup important in useEffect?",
        "How do dependency arrays work?",
        "What are common useEffect mistakes?"
      ],
      tasks: [
        "Fetch data from an API with error handling",
        "Create a component with proper cleanup",
        "Implement a search with API debouncing",
        "Build a component that syncs with localStorage"
      ]
    }
  },
  {
    id: "react-04",
    title: "Component Communication and Lifting State",
    description: "Learn patterns for component communication and state management",
    duration: "45 minutes",
    difficulty: "intermediate",
    objectives: [
      "Understand component communication patterns",
      "Master lifting state up technique",
      "Learn prop drilling and its solutions",
      "Implement callback functions for child-to-parent communication"
    ],
    prerequisites: [
      "React state management",
      "Component composition",
      "JavaScript functions and callbacks"
    ],
    content: {
      theory: `
        Component communication is essential for building complex React applications.
        
        **Communication Patterns:**
        - Parent to Child: Props
        - Child to Parent: Callback functions
        - Sibling to Sibling: Lift state up
        - Distant Components: Context API or state management
        
        **Lifting State Up:**
        - Move shared state to common ancestor
        - Pass state and setters as props
        - Enables sibling communication
        - Maintains single source of truth
      `,
      practice: `
        **Parent-Child Communication:**
        \`\`\`jsx
        // Parent Component
        function ShoppingApp() {
          const [cartItems, setCartItems] = useState([]);
          
          const addToCart = (product) => {
            setCartItems(prev => [...prev, product]);
          };
          
          const removeFromCart = (productId) => {
            setCartItems(prev => prev.filter(item => item.id !== productId));
          };
          
          return (
            <div>
              <ProductList onAddToCart={addToCart} />
              <Cart 
                items={cartItems} 
                onRemoveFromCart={removeFromCart} 
              />
            </div>
          );
        }
        
        // Child Component
        function ProductList({ onAddToCart }) {
          const products = [
            { id: 1, name: 'Laptop', price: 999 },
            { id: 2, name: 'Phone', price: 599 }
          ];
          
          return (
            <div>
              {products.map(product => (
                <div key={product.id}>
                  <h3>{product.name}</h3>
                  <p>\${product.price}</p>
                  <button onClick={() => onAddToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          );
        }
        
        function Cart({ items, onRemoveFromCart }) {
          const total = items.reduce((sum, item) => sum + item.price, 0);
          
          return (
            <div>
              <h2>Cart ({items.length} items)</h2>
              {items.map(item => (
                <div key={item.id}>
                  <span>{item.name} - \${item.price}</span>
                  <button onClick={() => onRemoveFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
              <div>Total: \${total}</div>
            </div>
          );
        }
        \`\`\`
        
        **Form with Multiple Inputs:**
        \`\`\`jsx
        function ContactForm() {
          const [formData, setFormData] = useState({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
          
          const updateField = (field, value) => {
            setFormData(prev => ({
              ...prev,
              [field]: value
            }));
          };
          
          return (
            <form>
              <FormInput
                label="Name"
                value={formData.name}
                onChange={(value) => updateField('name', value)}
              />
              <FormInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => updateField('email', value)}
              />
              <FormSelect
                label="Subject"
                value={formData.subject}
                options={['General', 'Support', 'Sales']}
                onChange={(value) => updateField('subject', value)}
              />
              <FormTextarea
                label="Message"
                value={formData.message}
                onChange={(value) => updateField('message', value)}
              />
            </form>
          );
        }
        
        function FormInput({ label, type = 'text', value, onChange }) {
          return (
            <div>
              <label>{label}</label>
              <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
              />
            </div>
          );
        }
        \`\`\`
      `,
      examples: [
        "Shopping cart with product list",
        "Todo app with categories",
        "Multi-step form wizard",
        "Dashboard with widgets"
      ],
      exercises: [
        "Build a blog with post list and detail view",
        "Create a quiz app with questions and results",
        "Implement a file explorer with folders and files",
        "Design a chat app with message list and input"
      ]
    },
    resources: {
      links: [
        "https://react.dev/learn/sharing-state-between-components",
        "https://react.dev/learn/passing-data-deeply-with-context",
        "https://react.dev/learn/thinking-in-react"
      ],
      tools: [
        "React Developer Tools",
        "Component tree visualization",
        "State debugging tools"
      ],
      documentation: [
        "Component Communication Guide",
        "State Management Patterns",
        "React Architecture Best Practices"
      ]
    },
    assessment: {
      questions: [
        "When should you lift state up?",
        "How do you pass data from child to parent?",
        "What is prop drilling and how do you avoid it?",
        "How do you design component hierarchies?"
      ],
      tasks: [
        "Build an app with shared state between siblings",
        "Implement a form with reusable input components",
        "Create a master-detail interface",
        "Design a component tree for a complex app"
      ]
    }
  },
  {
    id: "react-05",
    title: "Building a Complete Mini Project",
    description: "Combine all React concepts to build a complete task management application",
    duration: "90 minutes",
    difficulty: "intermediate",
    objectives: [
      "Apply all learned React concepts in a real project",
      "Implement CRUD operations with local storage",
      "Create a responsive and interactive UI",
      "Practice component architecture and state management"
    ],
    prerequisites: [
      "All previous React lessons",
      "Tailwind CSS knowledge",
      "JavaScript array methods"
    ],
    content: {
      theory: `
        This project combines all React concepts learned:
        - Component composition and reusability
        - State management with useState
        - Side effects with useEffect
        - Component communication patterns
        - Form handling and validation
        - Local storage integration
        
        **Project Features:**
        - Add, edit, delete tasks
        - Mark tasks as complete
        - Filter tasks by status
        - Persist data in localStorage
        - Responsive design with Tailwind
      `,
      practice: `
        **Project Structure:**
        \`\`\`
        src/
        ├── components/
        │   ├── TaskForm.jsx
        │   ├── TaskList.jsx
        │   ├── TaskItem.jsx
        │   ├── TaskFilter.jsx
        │   └── TaskStats.jsx
        ├── hooks/
        │   └── useLocalStorage.js
        ├── utils/
        │   └── taskUtils.js
        └── App.jsx
        \`\`\`
        
        **Main App Component:**
        \`\`\`jsx
        import { useState, useEffect } from 'react';
        import TaskForm from './components/TaskForm';
        import TaskList from './components/TaskList';
        import TaskFilter from './components/TaskFilter';
        import TaskStats from './components/TaskStats';
        
        function App() {
          const [tasks, setTasks] = useState([]);
          const [filter, setFilter] = useState('all');
          
          // Load tasks from localStorage on mount
          useEffect(() => {
            const savedTasks = localStorage.getItem('tasks');
            if (savedTasks) {
              setTasks(JSON.parse(savedTasks));
            }
          }, []);
          
          // Save tasks to localStorage when tasks change
          useEffect(() => {
            localStorage.setItem('tasks', JSON.stringify(tasks));
          }, [tasks]);
          
          const addTask = (taskText) => {
            const newTask = {
              id: Date.now(),
              text: taskText,
              completed: false,
              createdAt: new Date().toISOString()
            };
            setTasks(prev => [...prev, newTask]);
          };
          
          const updateTask = (id, updates) => {
            setTasks(prev => prev.map(task =>
              task.id === id ? { ...task, ...updates } : task
            ));
          };
          
          const deleteTask = (id) => {
            setTasks(prev => prev.filter(task => task.id !== id));
          };
          
          const filteredTasks = tasks.filter(task => {
            if (filter === 'active') return !task.completed;
            if (filter === 'completed') return task.completed;
            return true;
          });
          
          return (
            <div className="min-h-screen bg-gray-100 py-8">
              <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Task Manager
                </h1>
                
                <TaskForm onAddTask={addTask} />
                <TaskStats tasks={tasks} />
                <TaskFilter 
                  currentFilter={filter} 
                  onFilterChange={setFilter} 
                />
                <TaskList
                  tasks={filteredTasks}
                  onUpdateTask={updateTask}
                  onDeleteTask={deleteTask}
                />
              </div>
            </div>
          );
        }
        
        export default App;
        \`\`\`
        
        **Task Form Component:**
        \`\`\`jsx
        import { useState } from 'react';
        
        function TaskForm({ onAddTask }) {
          const [taskText, setTaskText] = useState('');
          
          const handleSubmit = (e) => {
            e.preventDefault();
            if (taskText.trim()) {
              onAddTask(taskText.trim());
              setTaskText('');
            }
          };
          
          return (
            <form onSubmit={handleSubmit} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Add Task
                </button>
              </div>
            </form>
          );
        }
        
        export default TaskForm;
        \`\`\`
        
        **Task Item Component:**
        \`\`\`jsx
        import { useState } from 'react';
        
        function TaskItem({ task, onUpdate, onDelete }) {
          const [isEditing, setIsEditing] = useState(false);
          const [editText, setEditText] = useState(task.text);
          
          const handleToggleComplete = () => {
            onUpdate(task.id, { completed: !task.completed });
          };
          
          const handleEdit = () => {
            setIsEditing(true);
            setEditText(task.text);
          };
          
          const handleSaveEdit = () => {
            if (editText.trim()) {
              onUpdate(task.id, { text: editText.trim() });
              setIsEditing(false);
            }
          };
          
          const handleCancelEdit = () => {
            setIsEditing(false);
            setEditText(task.text);
          };
          
          return (
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggleComplete}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              
              {isEditing ? (
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <span
                    className={
                      task.completed 
                        ? 'flex-1 text-gray-500 line-through' 
                        : 'flex-1 text-gray-900'
                    }
                  >
                    {task.text}
                  </span>
                  <button
                    onClick={handleEdit}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          );
        }
        
        export default TaskItem;
        \`\`\`
      `,
      examples: [
        "Complete task management application",
        "Local storage integration",
        "Responsive component design",
        "Interactive form handling"
      ],
      exercises: [
        "Add task categories and filtering",
        "Implement task due dates",
        "Add task priority levels",
        "Create task search functionality"
      ]
    },
    resources: {
      links: [
        "https://react.dev/learn/tutorial-tic-tac-toe",
        "https://react.dev/learn/thinking-in-react",
        "https://tailwindcss.com/docs"
      ],
      tools: [
        "React Developer Tools",
        "Browser Local Storage",
        "Tailwind CSS"
      ],
      documentation: [
        "React Project Structure Guide",
        "Local Storage API",
        "Component Design Patterns"
      ]
    },
    assessment: {
      questions: [
        "How do you structure a React project?",
        "What are the benefits of component composition?",
        "How do you persist data in the browser?",
        "What makes a good React component?"
      ],
      tasks: [
        "Complete the task management application",
        "Add at least 3 additional features",
        "Ensure responsive design works on mobile",
        "Implement proper error handling"
      ]
    }
  }
];