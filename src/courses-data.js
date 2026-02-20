const courses = [
  {
    id: 'python', name: 'Python', icon: '🐍', category: 'language',
    color: '#3776AB', desc: 'Versatile language for web, data science, AI, and automation.',
    skills: ['Web Dev', 'Data Science', 'Automation', 'AI/ML'],
    levels: {
      beginner: {
        title: 'Python Fundamentals',
        topics: [
          { title: 'Installing Python & IDE Setup', desc: 'Set up Python, VS Code or PyCharm. Run your first script.', resources: [{ name: 'Python.org Download', url: 'https://python.org' }, { name: 'VS Code Python Setup', url: 'https://code.visualstudio.com/docs/python/python-tutorial' }] },
          { title: 'Variables, Data Types & Operators', desc: 'Strings, integers, floats, booleans. Type casting and basic math.', resources: [{ name: 'W3Schools Python', url: 'https://w3schools.com/python/' }] },
          { title: 'Control Flow (if/else, loops)', desc: 'Conditional statements, for/while loops, break and continue.', resources: [{ name: 'Real Python - Control Flow', url: 'https://realpython.com/python-conditional-statements/' }] },
          { title: 'Functions & Scope', desc: 'Defining functions, parameters, return values, local vs global scope.', resources: [{ name: 'Python Functions Guide', url: 'https://realpython.com/defining-your-own-python-function/' }] },
          { title: 'Lists, Tuples & Dictionaries', desc: 'Core data structures, indexing, slicing, methods.', resources: [{ name: 'Python Data Structures', url: 'https://docs.python.org/3/tutorial/datastructures.html' }] },
          { title: 'String Manipulation', desc: 'f-strings, methods, slicing, regex basics.', resources: [{ name: 'String Methods', url: 'https://realpython.com/python-strings/' }] },
          { title: 'File I/O', desc: 'Reading/writing files, CSV handling, context managers.', resources: [{ name: 'File Handling', url: 'https://realpython.com/read-write-files-python/' }] },
          { title: 'Error Handling', desc: 'try/except, custom exceptions, debugging techniques.', resources: [{ name: 'Python Exceptions', url: 'https://realpython.com/python-exceptions/' }] },
          { title: 'Modules & Packages', desc: 'Importing, pip, creating your own modules.', resources: [{ name: 'Python Modules', url: 'https://docs.python.org/3/tutorial/modules.html' }] },
          { title: 'Mini Project: CLI Todo App', desc: 'Build a command-line todo list application.', resources: [] }
        ]
      },
      intermediate: {
        title: 'Python Intermediate',
        topics: [
          { title: 'OOP - Classes & Objects', desc: 'Classes, inheritance, polymorphism, encapsulation.', resources: [{ name: 'OOP in Python', url: 'https://realpython.com/python3-object-oriented-programming/' }] },
          { title: 'Decorators & Generators', desc: 'Function decorators, yield, generator expressions.', resources: [{ name: 'Decorators Guide', url: 'https://realpython.com/primer-on-python-decorators/' }] },
          { title: 'List Comprehensions & Lambda', desc: 'Pythonic code patterns, map/filter/reduce.', resources: [{ name: 'Comprehensions', url: 'https://realpython.com/list-comprehension-python/' }] },
          { title: 'Working with APIs', desc: 'requests library, REST APIs, JSON parsing.', resources: [{ name: 'Python API Tutorial', url: 'https://realpython.com/api-integration-in-python/' }] },
          { title: 'Database with SQLite/PostgreSQL', desc: 'SQL basics, ORM with SQLAlchemy.', resources: [{ name: 'SQLAlchemy Tutorial', url: 'https://docs.sqlalchemy.org/en/20/tutorial/' }] },
          { title: 'Web Scraping', desc: 'BeautifulSoup, Scrapy, ethical scraping.', resources: [{ name: 'Web Scraping Guide', url: 'https://realpython.com/beautiful-soup-web-scraper-python/' }] },
          { title: 'Testing with pytest', desc: 'Unit tests, fixtures, mocking, TDD.', resources: [{ name: 'pytest Docs', url: 'https://docs.pytest.org/' }] },
          { title: 'Virtual Environments & Packaging', desc: 'venv, poetry, publishing to PyPI.', resources: [{ name: 'Python Packaging', url: 'https://packaging.python.org/' }] },
          { title: 'Project: Flask REST API', desc: 'Build a full REST API with Flask.', resources: [] }
        ]
      },
      pro: {
        title: 'Python Pro',
        topics: [
          { title: 'Async Programming', desc: 'asyncio, aiohttp, concurrent.futures.', resources: [{ name: 'Async IO Guide', url: 'https://realpython.com/async-io-python/' }] },
          { title: 'Design Patterns in Python', desc: 'Singleton, Factory, Observer, Strategy patterns.', resources: [{ name: 'Python Patterns', url: 'https://refactoring.guru/design-patterns/python' }] },
          { title: 'Metaclasses & Descriptors', desc: 'Advanced OOP, __new__, __init_subclass__.', resources: [{ name: 'Metaclasses', url: 'https://realpython.com/python-metaclasses/' }] },
          { title: 'Performance Optimization', desc: 'Profiling, Cython, multiprocessing, caching.', resources: [{ name: 'Python Performance', url: 'https://wiki.python.org/moin/PythonSpeed/PerformanceTips' }] },
          { title: 'FastAPI & Microservices', desc: 'Modern async APIs, Docker, deployment.', resources: [{ name: 'FastAPI Docs', url: 'https://fastapi.tiangolo.com/' }] },
          { title: 'Data Pipelines & ETL', desc: 'Airflow, Celery, data processing at scale.', resources: [{ name: 'Apache Airflow', url: 'https://airflow.apache.org/' }] },
          { title: 'Contributing to Open Source', desc: 'Git workflow, PR reviews, Python internals.', resources: [{ name: 'CPython Dev Guide', url: 'https://devguide.python.org/' }] },
          { title: 'Project: Production Microservice', desc: 'Build and deploy a production-grade service.', resources: [] }
        ]
      }
    }
  },
  {
    id: 'java', name: 'Java', icon: '☕', category: 'language',
    color: '#ED8B00', desc: 'Enterprise-grade language for backend, Android, and large-scale systems.',
    skills: ['Backend', 'Android', 'Enterprise', 'Spring'],
    levels: {
      beginner: { title: 'Java Fundamentals', topics: [
        { title: 'JDK Setup & Hello World', desc: 'Install JDK, IntelliJ IDEA, compile and run.', resources: [{ name: 'Java Download', url: 'https://www.oracle.com/java/technologies/downloads/' }] },
        { title: 'Variables & Data Types', desc: 'Primitive types, type casting, operators.', resources: [{ name: 'Java Basics', url: 'https://dev.java/learn/getting-started/' }] },
        { title: 'Control Structures', desc: 'if/else, switch, for, while, do-while loops.', resources: [{ name: 'Java Control Flow', url: 'https://www.w3schools.com/java/' }] },
        { title: 'Methods & Arrays', desc: 'Defining methods, method overloading, arrays.', resources: [{ name: 'Java Methods', url: 'https://dev.java/learn/' }] },
        { title: 'OOP Basics', desc: 'Classes, objects, constructors, this keyword.', resources: [{ name: 'Java OOP', url: 'https://dev.java/learn/oop/' }] },
        { title: 'Inheritance & Interfaces', desc: 'extends, implements, abstract classes.', resources: [] },
        { title: 'Exception Handling', desc: 'try-catch-finally, custom exceptions.', resources: [] },
        { title: 'Collections Framework', desc: 'ArrayList, HashMap, HashSet, Iterator.', resources: [{ name: 'Collections', url: 'https://dev.java/learn/api/collections-framework/' }] },
        { title: 'Project: Bank Account System', desc: 'Console-based banking app with OOP.', resources: [] }
      ]},
      intermediate: { title: 'Java Intermediate', topics: [
        { title: 'Generics & Enums', desc: 'Generic classes, bounded types, enumerations.', resources: [] },
        { title: 'Streams & Lambda', desc: 'Functional programming in Java, stream API.', resources: [{ name: 'Java Streams', url: 'https://dev.java/learn/api/streams/' }] },
        { title: 'Multithreading', desc: 'Threads, Runnable, ExecutorService, synchronization.', resources: [] },
        { title: 'File I/O & NIO', desc: 'java.nio, BufferedReader, serialization.', resources: [] },
        { title: 'JDBC & Database Access', desc: 'Connecting to databases, PreparedStatement.', resources: [] },
        { title: 'Maven & Gradle', desc: 'Build tools, dependency management.', resources: [{ name: 'Maven Guide', url: 'https://maven.apache.org/guides/' }] },
        { title: 'Unit Testing with JUnit', desc: 'JUnit 5, Mockito, test-driven development.', resources: [] },
        { title: 'Spring Boot Basics', desc: 'REST APIs, dependency injection, auto-config.', resources: [{ name: 'Spring Boot', url: 'https://spring.io/projects/spring-boot' }] },
        { title: 'Project: REST API with Spring Boot', desc: 'Full CRUD API with Spring Boot.', resources: [] }
      ]},
      pro: { title: 'Java Pro', topics: [
        { title: 'JVM Internals', desc: 'Class loading, memory model, garbage collection.', resources: [] },
        { title: 'Design Patterns', desc: 'GoF patterns, SOLID principles in Java.', resources: [{ name: 'Java Patterns', url: 'https://refactoring.guru/design-patterns/java' }] },
        { title: 'Reactive Programming', desc: 'Project Reactor, WebFlux, reactive streams.', resources: [] },
        { title: 'Microservices Architecture', desc: 'Spring Cloud, service discovery, circuit breakers.', resources: [] },
        { title: 'Kafka & Message Queues', desc: 'Event-driven architecture, Kafka Streams.', resources: [{ name: 'Apache Kafka', url: 'https://kafka.apache.org/' }] },
        { title: 'Performance Tuning', desc: 'JMH benchmarks, profiling, GC tuning.', resources: [] },
        { title: 'Project: Distributed Microservices', desc: 'Build a production microservices system.', resources: [] }
      ]}
    }
  },
  {
    id: 'cpp', name: 'C++', icon: '⚡', category: 'language',
    color: '#00599C', desc: 'High-performance language for systems programming, games, and competitive coding.',
    skills: ['Systems', 'Games', 'Embedded', 'Competitive'],
    levels: {
      beginner: { title: 'C++ Fundamentals', topics: [
        { title: 'Setup & Compilation', desc: 'Install g++/MSVC, compile from terminal.', resources: [{ name: 'C++ Getting Started', url: 'https://www.learncpp.com/' }] },
        { title: 'Variables & Types', desc: 'int, float, char, bool, auto keyword.', resources: [] },
        { title: 'Control Flow', desc: 'if/else, switch, loops, range-based for.', resources: [] },
        { title: 'Functions & Overloading', desc: 'Function declarations, default params, overloading.', resources: [] },
        { title: 'Arrays & Strings', desc: 'C-style arrays, std::string, string operations.', resources: [] },
        { title: 'Pointers & References', desc: 'Memory addresses, dereferencing, pass by reference.', resources: [{ name: 'Pointers Tutorial', url: 'https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/' }] },
        { title: 'Structs & Classes', desc: 'OOP basics, access specifiers, constructors.', resources: [] },
        { title: 'STL Containers', desc: 'vector, map, set, stack, queue.', resources: [] },
        { title: 'Project: Student Grade System', desc: 'Console app managing student records.', resources: [] }
      ]},
      intermediate: { title: 'C++ Intermediate', topics: [
        { title: 'Inheritance & Polymorphism', desc: 'Virtual functions, abstract classes, vtable.', resources: [] },
        { title: 'Templates', desc: 'Function/class templates, template specialization.', resources: [] },
        { title: 'Smart Pointers', desc: 'unique_ptr, shared_ptr, weak_ptr, RAII.', resources: [{ name: 'Smart Pointers', url: 'https://en.cppreference.com/w/cpp/memory' }] },
        { title: 'STL Algorithms', desc: 'sort, find, transform, accumulate.', resources: [] },
        { title: 'File I/O & Streams', desc: 'fstream, stringstream, binary files.', resources: [] },
        { title: 'Exception Handling', desc: 'try/catch, custom exceptions, noexcept.', resources: [] },
        { title: 'Build Systems (CMake)', desc: 'CMakeLists.txt, targets, libraries.', resources: [{ name: 'CMake Tutorial', url: 'https://cmake.org/cmake/help/latest/guide/tutorial/' }] },
        { title: 'Project: Banking System with OOP', desc: 'Full OOP banking application.', resources: [] }
      ]},
      pro: { title: 'C++ Pro', topics: [
        { title: 'Move Semantics & Perfect Forwarding', desc: 'Rvalue references, std::move, forwarding.', resources: [] },
        { title: 'Concurrency & Multithreading', desc: 'std::thread, mutex, condition_variable, atomics.', resources: [] },
        { title: 'Modern C++ (17/20/23)', desc: 'Concepts, ranges, coroutines, modules.', resources: [{ name: 'C++20 Features', url: 'https://en.cppreference.com/w/cpp/20' }] },
        { title: 'Memory Management Deep Dive', desc: 'Allocators, memory pools, cache optimization.', resources: [] },
        { title: 'Design Patterns in C++', desc: 'CRTP, policy-based design, type erasure.', resources: [] },
        { title: 'Project: Game Engine Core', desc: 'Build a simple 2D game engine.', resources: [] }
      ]}
    }
  },
  {
    id: 'scala', name: 'Scala', icon: '🔷', category: 'language',
    color: '#DC322F', desc: 'Functional + OOP language on JVM for big data and concurrent systems.',
    skills: ['Big Data', 'Spark', 'Functional', 'Akka'],
    levels: {
      beginner: { title: 'Scala Fundamentals', topics: [
        { title: 'Setup & sbt', desc: 'Install Scala, sbt build tool, IntelliJ plugin.', resources: [{ name: 'Scala Getting Started', url: 'https://docs.scala-lang.org/getting-started/' }] },
        { title: 'Val, Var & Types', desc: 'Immutability, type inference, basic types.', resources: [] },
        { title: 'Control Structures', desc: 'if expressions, for comprehensions, match.', resources: [] },
        { title: 'Functions & Methods', desc: 'def, anonymous functions, higher-order functions.', resources: [] },
        { title: 'Collections', desc: 'List, Map, Set, Seq — immutable by default.', resources: [] },
        { title: 'Classes & Objects', desc: 'Case classes, companion objects, traits.', resources: [] },
        { title: 'Pattern Matching', desc: 'Match expressions, guards, sealed traits.', resources: [{ name: 'Pattern Matching', url: 'https://docs.scala-lang.org/tour/pattern-matching.html' }] },
        { title: 'Project: CLI Calculator', desc: 'Functional calculator with pattern matching.', resources: [] }
      ]},
      intermediate: { title: 'Scala Intermediate', topics: [
        { title: 'Functional Programming', desc: 'map, flatMap, fold, Option, Either.', resources: [] },
        { title: 'Implicits & Type Classes', desc: 'Implicit conversions, context bounds, given/using.', resources: [] },
        { title: 'Futures & Concurrency', desc: 'scala.concurrent.Future, ExecutionContext.', resources: [] },
        { title: 'Testing with ScalaTest', desc: 'FlatSpec, WordSpec, property-based testing.', resources: [] },
        { title: 'Apache Spark Basics', desc: 'RDDs, DataFrames, transformations.', resources: [{ name: 'Spark Docs', url: 'https://spark.apache.org/docs/latest/' }] },
        { title: 'Project: Data Pipeline with Spark', desc: 'Build a data processing pipeline.', resources: [] }
      ]},
      pro: { title: 'Scala Pro', topics: [
        { title: 'Advanced Type System', desc: 'Variance, existential types, higher-kinded types.', resources: [] },
        { title: 'Cats & ZIO', desc: 'Effect systems, functional libraries.', resources: [{ name: 'Cats Docs', url: 'https://typelevel.org/cats/' }] },
        { title: 'Akka Actors', desc: 'Actor model, distributed systems, Akka Streams.', resources: [{ name: 'Akka Docs', url: 'https://akka.io/docs/' }] },
        { title: 'Spark Advanced', desc: 'Spark Streaming, ML pipelines, optimization.', resources: [] },
        { title: 'Project: Real-time Streaming App', desc: 'Build a real-time data pipeline.', resources: [] }
      ]}
    }
  },
  {
    id: 'javascript', name: 'JavaScript', icon: '🟨', category: 'language',
    color: '#F7DF1E', desc: 'The language of the web — frontend, backend, and everything between.',
    skills: ['Web', 'Frontend', 'DOM', 'ES6+'],
    levels: {
      beginner: { title: 'JavaScript Fundamentals', topics: [
        { title: 'Variables & Types', desc: 'let, const, var, primitives, typeof.', resources: [{ name: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }] },
        { title: 'Operators & Control Flow', desc: 'Comparison, logical operators, if/else, switch.', resources: [] },
        { title: 'Functions', desc: 'Declarations, expressions, arrow functions, closures.', resources: [] },
        { title: 'Arrays & Objects', desc: 'Array methods, object destructuring, spread.', resources: [] },
        { title: 'DOM Manipulation', desc: 'querySelector, events, creating elements.', resources: [{ name: 'DOM Tutorial', url: 'https://javascript.info/document' }] },
        { title: 'ES6+ Features', desc: 'Template literals, destructuring, modules.', resources: [] },
        { title: 'Async Basics', desc: 'Callbacks, Promises, async/await.', resources: [{ name: 'Async JS', url: 'https://javascript.info/async' }] },
        { title: 'Fetch API', desc: 'Making HTTP requests, handling JSON.', resources: [] },
        { title: 'Project: Interactive Quiz App', desc: 'Build a quiz app with DOM manipulation.', resources: [] }
      ]},
      intermediate: { title: 'JavaScript Intermediate', topics: [
        { title: 'Prototypes & Classes', desc: 'Prototype chain, ES6 classes, inheritance.', resources: [] },
        { title: 'Advanced Functions', desc: 'Closures, IIFE, currying, memoization.', resources: [] },
        { title: 'Error Handling Patterns', desc: 'try/catch, custom errors, error boundaries.', resources: [] },
        { title: 'Web APIs', desc: 'localStorage, geolocation, WebSockets.', resources: [] },
        { title: 'Tooling', desc: 'Webpack, Vite, ESLint, Prettier.', resources: [] },
        { title: 'Testing with Jest', desc: 'Unit tests, mocking, snapshot testing.', resources: [{ name: 'Jest Docs', url: 'https://jestjs.io/docs/getting-started' }] },
        { title: 'Project: Weather Dashboard', desc: 'API-driven weather app with charts.', resources: [] }
      ]},
      pro: { title: 'JavaScript Pro', topics: [
        { title: 'Event Loop & Concurrency', desc: 'Call stack, microtasks, event loop internals.', resources: [{ name: 'Event Loop', url: 'https://javascript.info/event-loop' }] },
        { title: 'Design Patterns', desc: 'Module, Observer, Singleton, Proxy patterns.', resources: [] },
        { title: 'Web Workers & Service Workers', desc: 'Background threads, offline-first PWAs.', resources: [] },
        { title: 'Performance Optimization', desc: 'Lazy loading, code splitting, tree shaking.', resources: [] },
        { title: 'WebAssembly Integration', desc: 'Calling Wasm from JS, performance gains.', resources: [] },
        { title: 'Project: Real-time Collab App', desc: 'Build a collaborative editor with WebSockets.', resources: [] }
      ]}
    }
  },
  {
    id: 'nodejs', name: 'Node.js', icon: '🟢', category: 'framework',
    color: '#339933', desc: 'JavaScript runtime for building scalable server-side applications.',
    skills: ['Backend', 'APIs', 'Express', 'Serverless'],
    levels: {
      beginner: { title: 'Node.js Fundamentals', topics: [
        { title: 'Node.js Setup & npm', desc: 'Install Node, npm basics, package.json.', resources: [{ name: 'Node.js Docs', url: 'https://nodejs.org/en/learn' }] },
        { title: 'Modules & require/import', desc: 'CommonJS vs ES modules, exports.', resources: [] },
        { title: 'File System (fs)', desc: 'Reading/writing files, streams.', resources: [] },
        { title: 'HTTP Module', desc: 'Creating a basic server, handling requests.', resources: [] },
        { title: 'Express.js Basics', desc: 'Routing, middleware, serving static files.', resources: [{ name: 'Express Guide', url: 'https://expressjs.com/en/guide/' }] },
        { title: 'Environment Variables', desc: 'dotenv, config management.', resources: [] },
        { title: 'Project: REST API Server', desc: 'Build a CRUD API with Express.', resources: [] }
      ]},
      intermediate: { title: 'Node.js Intermediate', topics: [
        { title: 'MongoDB & Mongoose', desc: 'NoSQL database, schemas, queries.', resources: [{ name: 'Mongoose Docs', url: 'https://mongoosejs.com/docs/' }] },
        { title: 'Authentication & JWT', desc: 'Passport, bcrypt, token-based auth.', resources: [] },
        { title: 'Error Handling & Logging', desc: 'Centralized errors, Winston logger.', resources: [] },
        { title: 'WebSockets with Socket.io', desc: 'Real-time communication, rooms.', resources: [] },
        { title: 'Testing with Mocha/Jest', desc: 'API testing, supertest, mocking.', resources: [] },
        { title: 'Project: Chat Application', desc: 'Real-time chat with Socket.io.', resources: [] }
      ]},
      pro: { title: 'Node.js Pro', topics: [
        { title: 'Clustering & Worker Threads', desc: 'Multi-core scaling, worker threads.', resources: [] },
        { title: 'GraphQL with Apollo', desc: 'Schema design, resolvers, subscriptions.', resources: [{ name: 'Apollo Docs', url: 'https://www.apollographql.com/docs/' }] },
        { title: 'Docker & Deployment', desc: 'Containerization, CI/CD, cloud deploy.', resources: [] },
        { title: 'Serverless Functions', desc: 'AWS Lambda, Vercel, edge computing.', resources: [] },
        { title: 'Monitoring & Observability', desc: 'APM, distributed tracing, health checks.', resources: [] },
        { title: 'Project: SaaS API Platform', desc: 'Build a production SaaS backend.', resources: [] }
      ]}
    }
  },
  {
    id: 'reactjs', name: 'React.js', icon: '⚛️', category: 'framework',
    color: '#61DAFB', desc: 'The most popular UI library for building modern, interactive web apps.',
    skills: ['Frontend', 'SPA', 'Hooks', 'Next.js'],
    levels: {
      beginner: { title: 'React Fundamentals', topics: [
        { title: 'React Setup (Vite/CRA)', desc: 'Create a React app, project structure.', resources: [{ name: 'React Docs', url: 'https://react.dev/learn' }] },
        { title: 'JSX & Components', desc: 'JSX syntax, functional components, composition.', resources: [] },
        { title: 'Props & State', desc: 'Passing data, useState, lifting state up.', resources: [] },
        { title: 'Event Handling', desc: 'onClick, onChange, form handling.', resources: [] },
        { title: 'Lists & Conditional Rendering', desc: 'map, keys, ternary, && operator.', resources: [] },
        { title: 'useEffect & Side Effects', desc: 'Lifecycle, cleanup, dependency arrays.', resources: [] },
        { title: 'Styling in React', desc: 'CSS modules, styled-components, Tailwind.', resources: [] },
        { title: 'Project: Todo App', desc: 'Classic todo app with full CRUD.', resources: [] }
      ]},
      intermediate: { title: 'React Intermediate', topics: [
        { title: 'React Router', desc: 'Client-side routing, nested routes, params.', resources: [{ name: 'React Router', url: 'https://reactrouter.com/' }] },
        { title: 'Context API & useReducer', desc: 'Global state without libraries.', resources: [] },
        { title: 'Custom Hooks', desc: 'Extract reusable logic into hooks.', resources: [] },
        { title: 'React Query / TanStack', desc: 'Server state, caching, mutations.', resources: [{ name: 'TanStack Query', url: 'https://tanstack.com/query' }] },
        { title: 'Form Libraries', desc: 'React Hook Form, Zod validation.', resources: [] },
        { title: 'Testing React Apps', desc: 'React Testing Library, Vitest.', resources: [] },
        { title: 'Project: E-commerce Dashboard', desc: 'Full dashboard with data fetching.', resources: [] }
      ]},
      pro: { title: 'React Pro', topics: [
        { title: 'Next.js & SSR/SSG', desc: 'Server-side rendering, static generation.', resources: [{ name: 'Next.js Docs', url: 'https://nextjs.org/docs' }] },
        { title: 'State Management (Zustand/Redux)', desc: 'Complex state, middleware, devtools.', resources: [] },
        { title: 'Performance Optimization', desc: 'React.memo, useMemo, code splitting.', resources: [] },
        { title: 'Animation Libraries', desc: 'Framer Motion, React Spring.', resources: [] },
        { title: 'Micro-frontends', desc: 'Module federation, architecture at scale.', resources: [] },
        { title: 'Project: Full-stack App with Next.js', desc: 'Production app with auth and database.', resources: [] }
      ]}
    }
  },
  {
    id: 'typescript', name: 'TypeScript', icon: '🔷', category: 'language',
    color: '#3178C6', desc: 'JavaScript with types — safer, scalable, and better developer experience.',
    skills: ['Type Safety', 'Generics', 'Full-stack', 'DX'],
    levels: {
      beginner: { title: 'TypeScript Basics', topics: [
        { title: 'Setup & tsconfig', desc: 'Install TS, configuration, compile.', resources: [{ name: 'TS Handbook', url: 'https://www.typescriptlang.org/docs/handbook/' }] },
        { title: 'Basic Types', desc: 'string, number, boolean, arrays, enums.', resources: [] },
        { title: 'Interfaces & Type Aliases', desc: 'Defining shapes, optional props, readonly.', resources: [] },
        { title: 'Functions with Types', desc: 'Parameter types, return types, overloads.', resources: [] },
        { title: 'Union & Intersection Types', desc: 'Type narrowing, discriminated unions.', resources: [] },
        { title: 'Classes in TypeScript', desc: 'Access modifiers, abstract classes.', resources: [] },
        { title: 'Project: Typed CLI Tool', desc: 'Build a type-safe command-line tool.', resources: [] }
      ]},
      intermediate: { title: 'TypeScript Intermediate', topics: [
        { title: 'Generics', desc: 'Generic functions, classes, constraints.', resources: [] },
        { title: 'Utility Types', desc: 'Partial, Pick, Omit, Record, Exclude.', resources: [{ name: 'Utility Types', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html' }] },
        { title: 'Type Guards & Assertions', desc: 'typeof, instanceof, custom guards, as.', resources: [] },
        { title: 'Module System', desc: 'Namespaces, declaration files, .d.ts.', resources: [] },
        { title: 'TS with React', desc: 'Typing props, hooks, events, contexts.', resources: [] },
        { title: 'TS with Node.js', desc: 'Express types, Prisma, type-safe APIs.', resources: [] },
        { title: 'Project: Typed REST API', desc: 'Full-stack type-safe application.', resources: [] }
      ]},
      pro: { title: 'TypeScript Pro', topics: [
        { title: 'Advanced Generics', desc: 'Mapped types, conditional types, infer.', resources: [] },
        { title: 'Template Literal Types', desc: 'String manipulation at type level.', resources: [] },
        { title: 'Type-Level Programming', desc: 'Recursive types, type challenges.', resources: [{ name: 'Type Challenges', url: 'https://github.com/type-challenges/type-challenges' }] },
        { title: 'Building Type-Safe Libraries', desc: 'Publishing npm packages with TS.', resources: [] },
        { title: 'Project: Type-Safe ORM', desc: 'Build a mini ORM with advanced types.', resources: [] }
      ]}
    }
  },
  {
    id: 'aiml', name: 'AI/ML', icon: '🤖', category: 'concept',
    color: '#FF6F61', desc: 'Machine learning and artificial intelligence — from basics to deep learning.',
    skills: ['ML', 'Deep Learning', 'NLP', 'Computer Vision'],
    levels: {
      beginner: { title: 'AI/ML Fundamentals', topics: [
        { title: 'Math Foundations', desc: 'Linear algebra, statistics, probability basics.', resources: [{ name: '3Blue1Brown', url: 'https://www.3blue1brown.com/' }] },
        { title: 'Python for Data Science', desc: 'NumPy, Pandas, Matplotlib essentials.', resources: [] },
        { title: 'Intro to Machine Learning', desc: 'Supervised vs unsupervised, train/test split.', resources: [{ name: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' }] },
        { title: 'Linear & Logistic Regression', desc: 'First ML models, gradient descent.', resources: [] },
        { title: 'Decision Trees & Random Forests', desc: 'Tree-based models, ensemble methods.', resources: [] },
        { title: 'Model Evaluation', desc: 'Accuracy, precision, recall, F1, ROC.', resources: [] },
        { title: 'Scikit-learn Essentials', desc: 'Pipelines, cross-validation, hyperparameters.', resources: [{ name: 'Scikit-learn', url: 'https://scikit-learn.org/' }] },
        { title: 'Project: House Price Predictor', desc: 'End-to-end ML project.', resources: [] }
      ]},
      intermediate: { title: 'AI/ML Intermediate', topics: [
        { title: 'Neural Networks Basics', desc: 'Perceptrons, activation functions, backprop.', resources: [] },
        { title: 'Deep Learning with PyTorch', desc: 'Tensors, autograd, building networks.', resources: [{ name: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' }] },
        { title: 'CNNs for Computer Vision', desc: 'Convolution, pooling, transfer learning.', resources: [] },
        { title: 'RNNs & Sequence Models', desc: 'LSTM, GRU, text classification.', resources: [] },
        { title: 'NLP Fundamentals', desc: 'Tokenization, embeddings, sentiment analysis.', resources: [{ name: 'Hugging Face', url: 'https://huggingface.co/learn' }] },
        { title: 'Model Deployment', desc: 'Flask/FastAPI serving, ONNX, TFLite.', resources: [] },
        { title: 'Project: Image Classifier', desc: 'Train and deploy a CNN model.', resources: [] }
      ]},
      pro: { title: 'AI/ML Pro', topics: [
        { title: 'Transformers & Attention', desc: 'Self-attention, BERT, GPT architecture.', resources: [{ name: 'Attention Paper', url: 'https://arxiv.org/abs/1706.03762' }] },
        { title: 'Large Language Models', desc: 'Fine-tuning, prompt engineering, RLHF.', resources: [] },
        { title: 'Generative AI', desc: 'GANs, diffusion models, VAEs.', resources: [] },
        { title: 'MLOps & Pipelines', desc: 'MLflow, Kubeflow, model versioning.', resources: [] },
        { title: 'Distributed Training', desc: 'Multi-GPU, DeepSpeed, model parallelism.', resources: [] },
        { title: 'Project: Fine-tune an LLM', desc: 'Fine-tune a model for custom task.', resources: [] }
      ]}
    }
  },
  {
    id: 'rag', name: 'RAG', icon: '🔗', category: 'concept',
    color: '#8B5CF6', desc: 'Retrieval-Augmented Generation — combine LLMs with your own data.',
    skills: ['LLMs', 'Embeddings', 'Vector DB', 'LangChain'],
    levels: {
      beginner: { title: 'RAG Fundamentals', topics: [
        { title: 'What is RAG?', desc: 'Architecture overview, why RAG matters.', resources: [{ name: 'RAG Overview', url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/' }] },
        { title: 'LLM APIs', desc: 'OpenAI, Anthropic, Google Gemini APIs.', resources: [] },
        { title: 'Text Embeddings', desc: 'What are embeddings, embedding models.', resources: [] },
        { title: 'Vector Databases', desc: 'Pinecone, ChromaDB, Weaviate basics.', resources: [{ name: 'ChromaDB', url: 'https://docs.trychroma.com/' }] },
        { title: 'Document Loading & Chunking', desc: 'PDF, web scraping, chunk strategies.', resources: [] },
        { title: 'LangChain Basics', desc: 'Chains, prompts, output parsers.', resources: [{ name: 'LangChain', url: 'https://python.langchain.com/' }] },
        { title: 'Project: Chat with PDF', desc: 'Build a PDF Q&A chatbot.', resources: [] }
      ]},
      intermediate: { title: 'RAG Intermediate', topics: [
        { title: 'Advanced Chunking', desc: 'Semantic chunking, recursive splitting.', resources: [] },
        { title: 'Hybrid Search', desc: 'Combining semantic + keyword search.', resources: [] },
        { title: 'Re-ranking', desc: 'Cross-encoders, relevance scoring.', resources: [] },
        { title: 'Multi-modal RAG', desc: 'Images, tables, structured data.', resources: [] },
        { title: 'Evaluation & Metrics', desc: 'RAGAS, faithfulness, relevancy scoring.', resources: [] },
        { title: 'Project: Knowledge Base Chatbot', desc: 'Multi-document RAG system.', resources: [] }
      ]},
      pro: { title: 'RAG Pro', topics: [
        { title: 'Agentic RAG', desc: 'Tool-using agents, multi-step retrieval.', resources: [] },
        { title: 'Graph RAG', desc: 'Knowledge graphs + vector retrieval.', resources: [] },
        { title: 'Production RAG', desc: 'Scaling, caching, monitoring, guardrails.', resources: [] },
        { title: 'Fine-tuning for RAG', desc: 'Embedding fine-tuning, domain adaptation.', resources: [] },
        { title: 'Project: Enterprise RAG Platform', desc: 'Production-grade RAG system.', resources: [] }
      ]}
    }
  },
  {
    id: 'sql', name: 'SQL', icon: '🗃️', category: 'concept',
    color: '#4479A1', desc: 'Query language for databases — essential for every developer and data role.',
    skills: ['Database', 'Analytics', 'PostgreSQL', 'Optimization'],
    levels: {
      beginner: { title: 'SQL Fundamentals', topics: [
        { title: 'Database Concepts', desc: 'Tables, rows, columns, primary keys.', resources: [{ name: 'SQL Tutorial', url: 'https://www.w3schools.com/sql/' }] },
        { title: 'SELECT & Filtering', desc: 'SELECT, WHERE, ORDER BY, LIMIT.', resources: [] },
        { title: 'INSERT, UPDATE, DELETE', desc: 'Data manipulation statements.', resources: [] },
        { title: 'JOINs', desc: 'INNER, LEFT, RIGHT, FULL JOIN.', resources: [{ name: 'SQL Joins Visual', url: 'https://joins.spathon.com/' }] },
        { title: 'Aggregate Functions', desc: 'COUNT, SUM, AVG, GROUP BY, HAVING.', resources: [] },
        { title: 'Subqueries', desc: 'Nested queries, IN, EXISTS.', resources: [] },
        { title: 'Creating Tables & Constraints', desc: 'CREATE TABLE, NOT NULL, UNIQUE, FK.', resources: [] },
        { title: 'Project: E-commerce Database', desc: 'Design and query a shop database.', resources: [] }
      ]},
      intermediate: { title: 'SQL Intermediate', topics: [
        { title: 'Window Functions', desc: 'ROW_NUMBER, RANK, LEAD, LAG, SUM OVER.', resources: [] },
        { title: 'CTEs & Recursive Queries', desc: 'WITH clause, recursive CTEs.', resources: [] },
        { title: 'Indexing', desc: 'B-tree, hash, composite indexes.', resources: [] },
        { title: 'Views & Stored Procedures', desc: 'Views, functions, triggers.', resources: [] },
        { title: 'Transactions & ACID', desc: 'BEGIN, COMMIT, ROLLBACK, isolation levels.', resources: [] },
        { title: 'Database Design & Normalization', desc: '1NF, 2NF, 3NF, denormalization.', resources: [] },
        { title: 'Project: Analytics Dashboard Queries', desc: 'Complex reporting queries.', resources: [] }
      ]},
      pro: { title: 'SQL Pro', topics: [
        { title: 'Query Optimization', desc: 'EXPLAIN, query plans, optimization tips.', resources: [] },
        { title: 'Partitioning & Sharding', desc: 'Table partitioning, horizontal scaling.', resources: [] },
        { title: 'PostgreSQL Advanced', desc: 'JSONB, full-text search, extensions.', resources: [{ name: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/' }] },
        { title: 'Database Administration', desc: 'Backup, replication, security.', resources: [] },
        { title: 'Data Warehousing', desc: 'Star schema, OLAP, BigQuery/Redshift.', resources: [] },
        { title: 'Project: High-Performance DB Design', desc: 'Design an optimized database system.', resources: [] }
      ]}
    }
  }
];

export { courses };
