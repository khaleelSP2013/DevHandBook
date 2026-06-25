import { Topic } from '../types';

export const topics: Topic[] = [
  {
    id: 'api-management',
    title: 'Azure API Management',
    description: 'APIM, API Gateway, Rate Limiting, and security policies.',
    icon: '🌐',
    questionCount: 5,
    questions: [
      {
        id: 1,
        question: 'What is Azure API Management (APIM)?',
        answer: `Azure API Management is a managed API Gateway service that provides:
• Authentication & Authorization
• Rate Limiting
• API Versioning
• Monitoring & Caching
• Request Transformation

Architecture: Client → APIM → Backend APIs`,
      },
      {
        id: 2,
        question: 'Why use APIM when we already have Ocelot?',
        answer: `Ocelot is an open-source API Gateway hosted within our application. APIM is a managed Azure service providing:
• Developer Portal
• Analytics & Subscription Keys
• Security Policies
• Monitoring & Versioning

Use Ocelot for Development, Azure API Management for Production.`,
      },
      {
        id: 3,
        question: 'Difference between API Gateway and Load Balancer?',
        answer: `API Gateway:
• API aware
• JWT validation
• Rate limiting
• Versioning
• Request transformation

Load Balancer:
• Network aware
• Traffic distribution only`,
      },
      {
        id: 4,
        question: 'What is Rate Limiting?',
        answer: `Rate Limiting restricts the number of API calls.

Example: 100 requests per minute.

If exceeded: HTTP 429 Too Many Requests`,
      },
      {
        id: 5,
        question: 'Why validate JWT in both APIM and the API?',
        answer: `Defense in Depth strategy:

APIM: Rejects invalid requests early — before they reach services.

API: Protects the service even if APIM is bypassed.

This dual validation ensures security at multiple layers.`,
      },
    ],
  },
  {
    id: 'key-vault',
    title: 'Azure Key Vault',
    description: 'Secrets management, Managed Identity, and secret rotation.',
    icon: '🔐',
    questionCount: 5,
    questions: [
      {
        id: 6,
        question: 'What is Azure Key Vault?',
        answer: `Azure Key Vault is a secure storage service for:
• Secrets
• API Keys
• Connection Strings
• Certificates
• Encryption Keys`,
      },
      {
        id: 7,
        question: 'Why not store secrets in appsettings.json?',
        answer: `Because source code repositories may expose credentials to unauthorized parties.

Instead: Store secrets in Azure Key Vault where access is controlled, audited, and encrypted at rest.`,
      },
      {
        id: 8,
        question: 'What is Managed Identity?',
        answer: `Managed Identity allows Azure resources to authenticate to other Azure services without storing usernames or passwords.

Flow: App Service → Managed Identity → Key Vault

This eliminates credential management entirely from the application code.`,
      },
      {
        id: 9,
        question: 'What happens if Key Vault is unavailable?',
        answer: `Possible mitigations:
• Cache secrets locally
• Retry requests with backoff
• Load secrets during application startup
• Use fallback configuration

Best practice: cache critical secrets at startup so the app can function during Key Vault outages.`,
      },
      {
        id: 10,
        question: 'What is Secret Rotation?',
        answer: `Secret Rotation means replacing secrets periodically without changing application code.

Examples of secrets that should be rotated:
• Database passwords
• API keys
• Certificates

Azure Key Vault supports automatic rotation with event-driven notifications.`,
      },
    ],
  },
  {
    id: 'service-bus',
    title: 'Azure Service Bus',
    description: 'Async messaging, queues, topics, DLQ, and delivery patterns.',
    icon: '📨',
    questionCount: 10,
    questions: [
      {
        id: 11,
        question: 'What is Azure Service Bus?',
        answer: `Azure Service Bus is a cloud messaging service used for asynchronous communication between microservices.

It decouples producers from consumers, enabling reliable message delivery even when services are temporarily unavailable.`,
      },
      {
        id: 12,
        question: 'Why use Service Bus instead of direct API calls?',
        answer: `Direct API calls create tight coupling.

Problem: If Notification Service is down, Vehicle Service may fail.

With Service Bus: Messages are stored until consumers become available — no lost data, no cascading failures.`,
      },
      {
        id: 13,
        question: 'Queue vs Topic — what is the difference?',
        answer: `Queue: One consumer receives each message.

Topic: Multiple subscribers receive each message.

Example — VehicleCreated Event:
• Notification Service
• Audit Service  
• Analytics Service

→ Use a Topic when multiple services need to react to the same event.`,
      },
      {
        id: 14,
        question: 'What happens if Notification Service is down?',
        answer: `Messages remain stored in Service Bus.

When the service recovers: Messages are processed in order.

Result: No data loss, guaranteed delivery, decoupled failure handling.`,
      },
      {
        id: 15,
        question: 'What is Message TTL?',
        answer: `TTL (Time To Live) defines how long a message remains valid.

Default TTL: 14 Days

After expiration:
• Message is deleted, OR
• Moved to Dead Letter Queue (DLQ)`,
      },
      {
        id: 16,
        question: 'What is Dead Letter Queue (DLQ)?',
        answer: `Messages that cannot be processed successfully are moved to the DLQ after exhausting retries.

Flow:
Retry 1 Failed → Retry 2 Failed → Retry 3 Failed → Retry 4 Failed → Retry 5 Failed → Move to DLQ

DLQ messages can be inspected, fixed, and reprocessed manually.`,
      },
      {
        id: 17,
        question: 'What is PeekLock?',
        answer: `PeekLock is a message receive mode where the message is locked while being processed.

Flow:
1. Consumer reads message
2. Consumer processes message
3. Consumer completes message (removes from queue)

If consumer crashes: Lock expires and the message becomes available again for redelivery.`,
      },
      {
        id: 18,
        question: 'What is At-Least-Once Delivery?',
        answer: `Azure Service Bus may deliver the same message more than once to guarantee no message is lost.

Consequence: Consumers must be idempotent — processing the same message twice should not cause duplicate effects.`,
      },
      {
        id: 19,
        question: 'What is Idempotency?',
        answer: `Idempotency means processing the same message multiple times produces the same result without side effects.

Implementation:
• Store the MessageId after processing
• On receiving a message, check if MessageId already exists
• If already processed: Ignore the message

This prevents duplicate records, duplicate emails, etc.`,
      },
      {
        id: 20,
        question: 'What is the Outbox Pattern?',
        answer: `Problem: Vehicle Saved ✔ — Event Publish Failed ✘ → Data inconsistency.

Solution (Outbox Pattern):
Save both the Vehicle record AND the Event in one database transaction.

A background worker then publishes events to Service Bus asynchronously.

This guarantees that if the save succeeds, the event will eventually be published.`,
      },
    ],
  },
  {
    id: 'azure-functions',
    title: 'Azure Functions',
    description: 'Serverless compute, triggers, scaling, and cold starts.',
    icon: '⚡',
    questionCount: 7,
    questions: [
      {
        id: 21,
        question: 'What is an Azure Function?',
        answer: `Azure Function is a serverless compute service that runs code only when triggered.

Benefits:
• Auto scaling — scales to zero and back up automatically
• Pay per execution — no cost when idle
• Event driven — reacts to events from many sources`,
      },
      {
        id: 22,
        question: 'What are Azure Function Triggers?',
        answer: `Common triggers:
• HTTP Trigger — responds to HTTP requests
• Service Bus Trigger — reacts to Service Bus messages
• Timer Trigger — runs on a schedule (cron)
• Blob Trigger — reacts to Azure Storage changes
• Queue Trigger — processes Azure Queue messages`,
      },
      {
        id: 23,
        question: 'What is a Service Bus Trigger?',
        answer: `A Service Bus Trigger causes the Azure Function to execute automatically when a message arrives on a Service Bus queue or topic subscription.

No polling needed — the trigger fires the function as soon as a message is available.`,
      },
      {
        id: 24,
        question: 'What happens if a Function crashes mid-processing?',
        answer: `The message lock expires automatically.

Service Bus then retries delivery to another function instance.

Eventually:
• Success — message is completed
• Or — message is moved to DLQ after max retries`,
      },
      {
        id: 25,
        question: 'What is Cold Start?',
        answer: `Cold Start is the delay experienced when an idle Function instance must be initialized before handling a request.

Mitigation options:
• Premium Plan — keeps instances pre-warmed
• Always On setting — prevents idle shutdown
• Minimize startup code and dependencies`,
      },
      {
        id: 26,
        question: 'How do Azure Functions scale?',
        answer: `Azure automatically creates additional function instances based on workload.

Example:
1000 messages in Service Bus → Multiple function instances spin up to process in parallel.

Scale-out is automatic; scale-in to zero when idle (Consumption Plan).`,
      },
    ],
  },
  {
    id: 'cognitive-search',
    title: 'Azure Cognitive Search',
    description: 'Full-text search, fuzzy matching, indexes, and AI enrichment.',
    icon: '🔍',
    questionCount: 4,
    questions: [
      {
        id: 27,
        question: 'What is Azure Cognitive Search?',
        answer: `Azure Cognitive Search is a cloud-based search engine providing:
• Full-text search
• Filtering & Sorting
• Suggestions & Autocomplete
• AI enrichment (OCR, entity extraction, sentiment)

It's designed for fast, relevant search across large datasets.`,
      },
      {
        id: 28,
        question: 'Why not just use SQL LIKE for search?',
        answer: `SQL LIKE becomes expensive and slow on large datasets because it performs full table scans.

Search engines are optimized for:
• Relevance ranking
• Fuzzy search (typo tolerance)
• Fast queries via inverted indexes`,
      },
      {
        id: 29,
        question: 'What is a Search Index?',
        answer: `A Search Index is a searchable structure similar to a denormalized table, optimized for reads.

Example — VehicleIndex:
• VehicleId
• VehicleName
• CustomerName
• VehicleStatus

Data is pushed into the index from the database for fast search queries.`,
      },
      {
        id: 30,
        question: 'What is Fuzzy Search?',
        answer: `Fuzzy Search handles spelling mistakes by finding results similar to the query.

Example:
Search: "Hnda" → Returns: "Honda"

It uses edit distance algorithms to match terms even with typos.`,
      },
    ],
  },
  {
    id: 'polly-resilience',
    title: 'Polly & Resilience',
    description: 'Retry, Circuit Breaker, Timeout, Bulkhead, and cascading failure prevention.',
    icon: '🛡️',
    questionCount: 7,
    questions: [
      {
        id: 32,
        question: 'What is Polly?',
        answer: `Polly is a .NET resilience library used to handle transient failures.

Common policies:
• Retry
• WaitAndRetry
• Circuit Breaker
• Timeout
• Fallback
• Bulkhead Isolation`,
      },
      {
        id: 33,
        question: 'What is Retry Policy?',
        answer: `Retry Policy automatically retries failed operations.

Example: Retry 3 times before failing.

Use WaitAndRetry for exponential backoff to avoid overwhelming a struggling service.`,
      },
      {
        id: 34,
        question: 'What is Timeout Policy?',
        answer: `Timeout Policy stops waiting after a specified duration.

Example: Cancel request after 5 seconds.

Without timeouts, a slow dependency can cause threads to pile up and exhaust resources.`,
      },
      {
        id: 35,
        question: 'What is Circuit Breaker?',
        answer: `Circuit Breaker prevents repeated calls to a failing service.

States:
1. Closed — requests flow normally
2. Open — requests are blocked (fail fast)
3. Half-Open — one test request is allowed

Flow: Closed → Open → Half-Open → Closed`,
      },
      {
        id: 36,
        question: 'Explain the Circuit Breaker rule with an example.',
        answer: `Example rule:
3 consecutive failures → Open circuit → Block requests for 30 seconds → Half-open test request

If test succeeds → Close circuit (back to normal)
If test fails → Re-open circuit (wait again)

This prevents hammering a failing service and gives it time to recover.`,
      },
      {
        id: 37,
        question: 'What is Bulkhead Isolation?',
        answer: `Bulkhead Isolation separates resource pools between services so one failing service cannot exhaust shared resources.

Example: Failure in Notification Service should not affect Vehicle Service threads or connection pools.

Named after ship bulkheads that prevent flooding from spreading between compartments.`,
      },
      {
        id: 38,
        question: 'How do you prevent cascading failures in microservices?',
        answer: `Use multiple Polly resilience policies:
• Retry — handle transient failures
• Timeout — stop waiting on slow services
• Circuit Breaker — fail fast when service is down
• Bulkhead Isolation — separate resource pools
• Fallback — return a degraded response instead of an error`,
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Architecture',
    description: 'Metrics, observability, and designing for scale.',
    icon: '📊',
    questionCount: 2,
    questions: [
      {
        id: 39,
        question: 'What metrics would you monitor in a microservices system?',
        answer: `APIM: Request Count, Latency, 4xx Errors, 5xx Errors

Service Bus: Active Messages, Queue Length, DLQ Count

Functions: Executions, Failures, Duration

Search: Query Latency, Failed Indexes

Database: CPU, Connections, Query Duration

Use Application Insights + Azure Monitor for dashboards and alerts.`,
      },
      {
        id: 40,
        question: 'Design a Vehicle Management System for 1 Lakh Concurrent Users.',
        answer: `Architecture:
Client → API Management → Vehicle API → SQL Database → Outbox Pattern → Azure Service Bus Topic

Subscribers: Notification Service, Audit Service, Analytics Service → Azure Functions → Azure Cognitive Search

Observability: Application Insights + Azure Monitor

Key Design Principles:
• Clean Architecture & JWT Authentication
• APIM Gateway with rate limiting
• Service Bus Topics with Outbox Pattern
• Polly: Circuit Breaker, Retry, Idempotency
• Dead Letter Queue handling
• Auto Scaling + Full Observability`,
      },
    ],
  },
  {
    id: 'csharp',
    title: 'C#',
    description: 'Core language features, runtime, and OOP fundamentals.',
    icon: '</>',
    questionCount: 5,
    questions: [
      {
        id: 41,
        question: 'What are the pillars of Object-Oriented Programming in C#?',
        answer: `The four pillars of OOP in C#:

1. Encapsulation — hiding internal state, exposing only what's needed via public APIs
2. Inheritance — deriving classes from base classes to reuse behavior
3. Polymorphism — objects of different types treated uniformly via base class or interface
4. Abstraction — defining contracts (interfaces/abstract classes) without implementation details`,
      },
      {
        id: 42,
        question: 'What is the difference between abstract class and interface in C#?',
        answer: `Abstract Class:
• Can have implementation
• Single inheritance only
• Can have constructors and fields
• Use when sharing common behavior

Interface:
• No implementation (before C# 8)
• Multiple interfaces allowed
• No fields or constructors
• Use when defining a contract

C# 8+ allows default interface methods, blurring the line slightly.`,
      },
      {
        id: 43,
        question: 'What is async/await in C#?',
        answer: `async/await enables non-blocking asynchronous programming.

Example:
public async Task<string> GetDataAsync() {
  var result = await httpClient.GetStringAsync(url);
  return result;
}

• async marks the method as asynchronous
• await suspends execution without blocking the thread
• Returns Task or Task<T>

This keeps threads free for other work while waiting for I/O.`,
      },
      {
        id: 44,
        question: 'What is the difference between Value Type and Reference Type?',
        answer: `Value Types (struct, int, bool, DateTime):
• Stored on the stack
• Copied when assigned
• No null by default

Reference Types (class, string, arrays):
• Stored on the heap
• Assignment copies the reference
• Can be null

Example: int a = 5; int b = a; — changing b does NOT affect a.
With a class, both variables point to the same object.`,
      },
      {
        id: 45,
        question: 'What is Dependency Injection in C#?',
        answer: `Dependency Injection (DI) is a design pattern where dependencies are provided externally rather than created inside a class.

Benefits:
• Loose coupling
• Easier unit testing (mock dependencies)
• Centralized configuration

ASP.NET Core has built-in DI:
services.AddScoped<IVehicleService, VehicleService>();

Then injected via constructor:
public VehicleController(IVehicleService service) { ... }`,
      },
    ],
  },
  // ── REACT JS TOPICS (from React JS Complete Guide PDF) ──────────────────
  {
    id: 'react-fundamentals',
    title: 'React JS Fundamentals',
    description: 'Core concepts: components, props, state, events, and JSX.',
    icon: '⚛️',
    questionCount: 10,
    questions: [
      {
        id: 101,
        question: 'What is React JS?',
        answer: `React JS is a JavaScript library developed by Meta for building User Interfaces (UI).

Key Points:
• Component-Based Architecture
• Virtual DOM for fast rendering
• Reusable and maintainable UI components

Example:
const App = () => {
  return <h1>Welcome to React</h1>;
};

Interview Answer:
React is a JavaScript library used to build fast, reusable, and interactive user interfaces using components.`,
      },
      {
        id: 102,
        question: 'What is the React Version History?',
        answer: `React 16 — Fiber Architecture, Error Boundaries
React 17 — Easier Upgrades
React 18 — Concurrent Rendering, Automatic Batching
React 19 — Server Components, Actions

Interview Answer:
React 16 introduced Fiber, React 18 introduced Concurrent Rendering and Automatic Batching, and React 19 focuses on Server Components and Actions.`,
      },
      {
        id: 103,
        question: 'Why use TypeScript in React?',
        answer: `Key Points:
• Strong Typing
• Compile-Time Validation
• Better IntelliSense

Example:
let age: number = 30;

Component Example:
type UserProps = {
  name: string;
};
const User = ({ name }: UserProps) => {
  return <h1>{name}</h1>;
};

Interview Answer:
TypeScript improves code quality by providing type safety, better tooling support, and easier maintenance.`,
      },
      {
        id: 104,
        question: 'What is the recommended React project structure?',
        answer: `src/
├── components
├── pages
├── hooks
├── services
├── store
├── routes
├── assets
├── types
└── App.tsx

Key Points:
• Separation of concerns
• Better maintainability
• Enterprise-ready structure

Interview Answer:
A well-structured React application separates components, pages, hooks, services, and state management for scalability.`,
      },
      {
        id: 105,
        question: 'What are Functional Components?',
        answer: `Key Points:
• Preferred over Class Components
• Simpler syntax
• Supports Hooks

Example:
const Welcome = () => {
  return <h1>Hello React</h1>;
};

Interview Answer:
Functional Components are lightweight React components that use Hooks to manage state and lifecycle behavior.`,
      },
      {
        id: 106,
        question: 'What are Props in React?',
        answer: `Props are used to pass data from Parent to Child.

Example:
type EmployeeProps = {
  name: string;
  salary: number;
};
const Employee = ({ name, salary }: EmployeeProps) => {
  return (
    <>
      <h2>{name}</h2>
      <h3>{salary}</h3>
    </>
  );
};

Usage: <Employee name="Khaleel" salary={50000} />

Key Points:
• Read-only
• Parent-to-child communication
• Reusable components

Interview Answer:
Props are immutable inputs passed from parent components to child components.`,
      },
      {
        id: 107,
        question: 'What is State and how does useState work?',
        answer: `Example:
const Counter = () => {
  const [count, setCount] = useState<number>(0);
  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
};

Key Points:
• Stores component data
• Triggers re-render on change
• Managed locally within the component

Interview Answer:
State is mutable data managed inside a component that controls its behavior and rendering.`,
      },
      {
        id: 108,
        question: 'How does Event Handling work in React?',
        answer: `Example:
const handleClick = () => {
  alert("Button Clicked");
};
<button onClick={handleClick}>Click Me</button>

Key Points:
• Handles user actions
• Uses camelCase syntax (onClick, onChange, onSubmit)
• Supports custom functions

Interview Answer:
React handles browser events through event handlers attached to JSX elements.`,
      },
      {
        id: 109,
        question: 'What is Conditional Rendering?',
        answer: `Example:
const isLoggedIn = true;
return (
  <>
    {isLoggedIn ? <Dashboard /> : <Login />}
  </>
);

Key Points:
• Render UI based on conditions
• Uses ternary operators
• Supports logical && operator

Interview Answer:
Conditional rendering allows components to display different UI based on application state.`,
      },
      {
        id: 110,
        question: 'How does List Rendering work in React?',
        answer: `Example:
const products = ["Laptop", "Mouse", "Keyboard"];
return (
  <ul>
    {products.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

Key Points:
• Uses map()
• Requires a unique key property on each element
• Efficient rendering via reconciliation

Interview Answer:
List rendering displays collections of data using the map() function and unique keys.`,
      },
    ],
  },
  {
    id: 'react-hooks',
    title: 'React Hooks',
    description: 'useEffect, useRef, useContext, useMemo, useCallback, useReducer, and custom hooks.',
    icon: '🪝',
    questionCount: 8,
    questions: [
      {
        id: 111,
        question: 'Explain useEffect — Mount, Update, Cleanup, and API calls.',
        answer: `Mount (runs once):
useEffect(() => {
  console.log("Mounted");
}, []);

Update (runs on dependency change):
useEffect(() => {
  console.log("Count Changed");
}, [count]);

Cleanup (runs on unmount):
useEffect(() => {
  return () => {
    console.log("Cleanup");
  };
}, []);

API Call:
useEffect(() => {
  fetch("/api/products")
    .then(res => res.json())
    .then(data => console.log(data));
}, []);

Key Points:
• Executes side effects
• Runs after rendering
• Supports cleanup function

Interview Answer:
useEffect manages side effects such as API calls, subscriptions, and event listeners.`,
      },
      {
        id: 112,
        question: 'What is useRef and when do you use it?',
        answer: `Example:
const inputRef = useRef<HTMLInputElement>(null);
const focusInput = () => {
  inputRef.current?.focus();
};
<input ref={inputRef} />
<button onClick={focusInput}>Focus</button>

Key Points:
• Access DOM elements directly
• Store mutable values across renders
• Does NOT trigger re-render when changed

Interview Answer:
useRef creates persistent references that survive re-renders without triggering updates.`,
      },
      {
        id: 113,
        question: 'What is the Context API and how do you use it?',
        answer: `Create Context:
export const UserContext = createContext("");

Provider:
<UserContext.Provider value="Khaleel">
  <Dashboard />
</UserContext.Provider>

Consumer:
const user = useContext(UserContext);

Key Points:
• Global state sharing
• Avoids prop drilling
• Built into React — no extra library needed

Interview Answer:
Context API provides a mechanism for sharing data globally without passing props through multiple levels.`,
      },
      {
        id: 114,
        question: 'What are Custom Hooks and how do you build one?',
        answer: `Example:
const useCounter = () => {
  const [count, setCount] = useState(0);
  const increment = () => setCount(c => c + 1);
  return { count, increment };
};

Usage:
const { count, increment } = useCounter();

Key Points:
• Encapsulate reusable stateful logic
• Cleaner components
• Must start with "use"

Interview Answer:
Custom Hooks encapsulate reusable stateful logic that can be shared across components.`,
      },
      {
        id: 115,
        question: 'What is useMemo and when should you use it?',
        answer: `useMemo caches computed values to prevent expensive recalculations.

Example:
const total = useMemo(() => {
  return products.reduce(
    (sum, p) => sum + p.price, 0
  );
}, [products]);

Key Points:
• Returns a memoized value
• Prevents expensive recalculations on every render
• Dependency array controls when to recalculate

Interview Answer:
useMemo caches values to avoid unnecessary expensive computations on re-renders.`,
      },
      {
        id: 116,
        question: 'What is useCallback and when should you use it?',
        answer: `useCallback caches function references to prevent recreation on every render.

Example:
const handleClick = useCallback(() => {
  console.log("Save");
}, []);

Key Points:
• Returns a memoized function
• Prevents function recreation on each render
• Especially useful with React.memo child components

useMemo vs useCallback:
useMemo → memoizes a VALUE (e.g. expensive calculation)
useCallback → memoizes a FUNCTION (e.g. event handler)

Interview Answer:
useCallback caches functions to avoid unnecessary re-renders in child components.`,
      },
      {
        id: 117,
        question: 'What is useReducer and when do you use it?',
        answer: `useReducer is used for complex state management as an alternative to useState.

Syntax:
const [state, dispatch] = useReducer(reducer, initialState);

Example reducer:
const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    default:
      return state;
  }
};

Usage:
dispatch({ type: 'increment' });

Key Points:
• Better for complex state with multiple sub-values
• Predictable state transitions
• Similar to Redux pattern

Interview Answer:
useReducer is preferred over useState for complex state logic with multiple actions.`,
      },
      {
        id: 118,
        question: 'What is the React Hooks Cheat Sheet?',
        answer: `useState — stores local component state
const [count, setCount] = useState(0);

useEffect — handles side effects (API calls, subscriptions)
useEffect(() => {}, []);

useContext — reads context values
const user = useContext(UserContext);

useRef — stores DOM references (no re-render)
const ref = useRef(null);

useMemo — memoizes computed values
const total = useMemo(() => calculate(), [items]);

useCallback — memoizes function references
const save = useCallback(() => {}, []);

useReducer — complex state management
const [state, dispatch] = useReducer(reducer, initialState);

Interview Answer:
Each hook has a specific role: useState for data, useEffect for side effects, useMemo/useCallback for performance, useRef for DOM access, and useReducer for complex state.`,
      },
    ],
  },
  {
    id: 'react-routing-forms',
    title: 'Routing, Forms & API',
    description: 'React Router, controlled forms, Axios, and lifecycle.',
    icon: '🗺️',
    questionCount: 4,
    questions: [
      {
        id: 119,
        question: 'How does React Router work?',
        answer: `Installation: npm install react-router-dom

Example:
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>

Key Points:
• Client-side routing — no full page refresh
• Route-based code splitting supported
• Supports nested routes, protected routes, and params

Interview Answer:
React Router enables navigation between pages without reloading the browser.`,
      },
      {
        id: 120,
        question: 'How do you make API calls using Axios?',
        answer: `Installation: npm install axios

Example:
import axios from "axios";
const getProducts = async () => {
  const response = await axios.get("/api/products");
  return response.data;
};

Key Points:
• Promise-based HTTP client
• Easy API integration
• Supports interceptors for auth headers, error handling

Interceptor example:
axios.interceptors.request.use(config => {
  config.headers.Authorization =
    \`Bearer \${localStorage.getItem("token")}\`;
  return config;
});

Interview Answer:
Axios is a popular HTTP client used for API communication in React applications.`,
      },
      {
        id: 121,
        question: 'How do you handle Forms in React?',
        answer: `Controlled Component pattern:
const [name, setName] = useState("");

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

Key Points:
• Controlled Components — React state drives input values
• Real-time updates on every keystroke
• Form validation can be applied via state checks or libraries like Formik + Yup

Interview Answer:
Controlled forms use React state to manage input values, giving full control over form data.`,
      },
      {
        id: 122,
        question: 'What are the React Lifecycle phases in Functional Components?',
        answer: `Mount (component added to DOM):
useEffect(() => {
  console.log("Mounted");
}, []);

Update (dependency value changed):
useEffect(() => {
  console.log("Updated");
}, [count]);

Unmount (component removed from DOM):
useEffect(() => {
  return () => {
    console.log("Unmounted");
  };
}, []);

Key Points:
• Mount → Update → Unmount
• Functional components use useEffect for all lifecycle phases
• Cleanup function handles subscriptions and timers

Interview Answer:
Functional component lifecycle behavior is achieved using useEffect hooks.`,
      },
    ],
  },
  {
    id: 'react-advanced',
    title: 'React Advanced Concepts',
    description: 'Fiber, Reconciliation, Virtual DOM, React 18 features, lazy loading, and performance.',
    icon: '🚀',
    questionCount: 8,
    questions: [
      {
        id: 123,
        question: 'Explain React Fiber and Concurrent Rendering.',
        answer: `React Fiber:
React Fiber is React's internal rendering engine introduced in React 16.

Key Points:
• Breaks rendering work into small units called Fibers
• Allows React to pause, resume, and prioritize rendering
• Improves UI responsiveness and performance

Flow: State Change → Break Work into Fibers → Pause/Resume → Commit DOM Updates

Concurrent Rendering:
Allows React to prepare multiple UI updates simultaneously and prioritize urgent updates.

Example:
const [isPending, startTransition] = useTransition();
startTransition(() => {
  setProducts(bigList);
});

Interview Answer:
React Fiber is React's reconciliation engine that enables incremental rendering, task prioritization, and concurrent rendering.`,
      },
      {
        id: 124,
        question: 'How does Reconciliation work in React?',
        answer: `Reconciliation is React's diffing algorithm used to compare Virtual DOM trees.

Key Points:
• Compares old Virtual DOM and new Virtual DOM
• Detects minimal changes needed
• Updates only affected Real DOM elements

Flow:
State Change → New Virtual DOM → Compare with Old Virtual DOM → Find Differences → Update Real DOM

Example:
Before: <h1>Hello</h1>
After:  <h1>Hello Khaleel</h1>
→ Only the text node changes, not the entire element.

Interview Answer:
Reconciliation is the process React uses to compare Virtual DOM trees and update only the changed parts of the Real DOM.`,
      },
      {
        id: 125,
        question: 'Virtual DOM vs Real DOM — what is the difference?',
        answer: `Virtual DOM:
• A lightweight JavaScript representation of the Real DOM
• Stored in memory
• Fast to compare and manipulate

Real DOM:
• The actual browser DOM
• Heavy and slow to update
• Browser managed

Comparison:
Virtual DOM → Memory Object, Fast, Lightweight, React Managed
Real DOM    → Browser DOM, Slow, Heavy, Browser Managed

Interview Answer:
Virtual DOM is an in-memory copy of the Real DOM that React uses to optimize UI updates by minimizing direct browser DOM manipulation.`,
      },
      {
        id: 126,
        question: 'What are the React 18 new features?',
        answer: `Automatic Batching:
Multiple state updates inside one event are batched into a single re-render.
setCount(1);
setName("John");
→ Single re-render (previously caused two renders)

Concurrent Rendering:
const [isPending, startTransition] = useTransition();
startTransition(() => {
  setProducts(data);
});

Key Points:
• Better performance and fewer renders
• Interruptible rendering — urgent updates take priority
• Priority-based update scheduling

Interview Answer:
React 18 introduced Concurrent Rendering and Automatic Batching to improve application performance and responsiveness.`,
      },
      {
        id: 127,
        question: 'How do you implement Lazy Loading and Suspense?',
        answer: `Lazy Loading — loads component only when required:
const Dashboard = lazy(() => import("./Dashboard"));

Key Points:
• Reduces initial bundle size
• Improves page load speed
• Components load on demand

Suspense — displays fallback while loading:
<Suspense fallback={<h1>Loading...</h1>}>
  <Dashboard />
</Suspense>

Key Points:
• Improves user experience during load
• Works seamlessly with lazy()
• Shows loading indicators

Interview Answer:
Lazy Loading reduces initial bundle size, while Suspense provides a loading UI until the component is ready.`,
      },
      {
        id: 128,
        question: 'How do you optimize React Performance?',
        answer: `React.memo — prevents re-render if props unchanged:
export default React.memo(Product);

useMemo — caches expensive calculations:
const total = useMemo(() => calculate(), [items]);

useCallback — caches function references:
const save = useCallback(() => {}, []);

Virtualization — renders only visible rows:
import { FixedSizeList } from "react-window";

Debouncing — delays expensive operations:
debounce(search, 500);

Additional techniques:
• Lazy loading + code splitting
• Pagination instead of loading all data
• API caching with React Query
• CDN for static assets

Interview Answer:
I use React.memo, useMemo, useCallback, lazy loading, virtualization, pagination, caching, and code splitting to optimize performance.`,
      },
      {
        id: 129,
        question: 'How do you implement JWT Authentication in React?',
        answer: `Flow:
User Login → API Authentication → Generate JWT → Store Token → Send Token in Header

Login:
const response = await axios.post("/login", credentials);
localStorage.setItem("token", response.data.token);

Axios Interceptor:
axios.interceptors.request.use(config => {
  config.headers.Authorization =
    \`Bearer \${localStorage.getItem("token")}\`;
  return config;
});

Protected Route:
const ProtectedRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" />;
};

Interview Answer:
JWT Authentication uses tokens to authenticate users, authorize requests, and secure APIs without maintaining server-side sessions.`,
      },
      {
        id: 130,
        question: 'Context API vs Redux Toolkit — when to use each?',
        answer: `Context API:
• Built-in React solution for global state
• Eliminates prop drilling
• Easy to implement
• Best for small/medium applications

Example:
const UserContext = createContext("");
<UserContext.Provider value="Khaleel">
  <App />
</UserContext.Provider>

Redux Toolkit:
• Official Redux solution
• Centralized state management
• Supports middleware (thunks, sagas)
• Ideal for enterprise applications

Example:
const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    increment: (state) => state + 1
  }
});

Interview Answer:
Context API is suitable for simple shared state, while Redux Toolkit is preferred for large applications with complex state management.`,
      },
    ],
  },
  {
    id: 'react-architecture',
    title: 'React Architecture & Patterns',
    description: 'Scalable architecture, React Query, enterprise structure for 1M users.',
    icon: '🏗️',
    questionCount: 3,
    questions: [
      {
        id: 131,
        question: 'React Query vs Redux — what is the difference?',
        answer: `React Query — manages SERVER state:
• API caching and background refetching
• Automatic loading and error handling
• Keeps server data fresh

Example:
const { data } = useQuery({
  queryKey: ["products"],
  queryFn: getProducts
});

Redux — manages CLIENT state:
• Stores UI state (modals, filters, cart)
• Centralized store
• Predictable state updates

Example:
dispatch(addToCart(product));

Interview Answer:
Redux manages client-side application state, while React Query manages server state with caching and automatic synchronization.`,
      },
      {
        id: 132,
        question: 'What is the Enterprise React folder structure?',
        answer: `src/
├── app
├── components       ← Shared UI components
├── pages            ← Page-level components
├── hooks            ← Custom hooks
├── services         ← API service layer
├── store            ← Redux Toolkit store
├── routes           ← Route definitions
├── contexts         ← Context providers
├── utils            ← Helper functions
├── assets           ← Images, fonts
├── types            ← TypeScript interfaces
└── App.tsx

Recommended Libraries:
• TypeScript
• Axios
• React Router
• Redux Toolkit
• React Query
• Material UI
• Formik + Yup (forms)
• Jest + React Testing Library

Interview Answer:
Enterprise React applications should follow feature-based architecture, TypeScript, centralized state management, reusable components, and scalable folder structures.`,
      },
      {
        id: 133,
        question: 'Design a Scalable React Application Architecture for 1 Million Users.',
        answer: `Feature-based Folder Structure:
src/features/
  ├── auth/
  ├── users/
  ├── products/
  └── orders/

Architecture Layers:
Presentation Layer → Component Layer → Hooks Layer → Service Layer → API Layer

Technology Stack:
• State Management   → Redux Toolkit
• Server State       → React Query
• Routing            → React Router
• Authentication     → JWT + Refresh Token

Performance Strategy:
• Code Splitting + Lazy Loading
• Caching (React Query + CDN)
• Virtualization for large lists
• Debouncing for search

Deployment Architecture:
React App → CDN → API Gateway → Microservices → Database

Interview Answer:
For a million-user React application, I would use TypeScript, feature-based architecture, Redux Toolkit for client state, React Query for server state, JWT authentication, code splitting, lazy loading, CDN caching, API Gateway, and microservices to ensure scalability and performance.`,
      },
    ],
  },
];

export const totalQuestions = topics.reduce((sum, t) => sum + t.questionCount, 0);
