module.exports = {

"[project]/.next-internal/server/app/api/projects/[slug]/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/@opentelemetry/api [external] (@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("@opentelemetry/api", () => require("@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/src/lib/utils.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "cn": (()=>cn),
    "formatDate": (()=>formatDate),
    "slugify": (()=>slugify)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/format.mjs [app-route] (ecmascript) <locals>");
;
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function slugify(text) {
    return text.toString().toLowerCase().trim().replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w-]+/g, '') // Remove all non-word chars
    .replace(/--+/g, '-'); // Replace multiple - with single -
}
function formatDate(dateString) {
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(new Date(dateString), "MMMM d, yyyy");
    } catch (error) {
        return dateString;
    }
}
}}),
"[project]/src/lib/placeholder-images.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"placeholderImages\":[{\"id\":\"news-1\",\"description\":\"Abstract network connections\",\"imageUrl\":\"https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3R8ZW58MHx8fHwxNzYxODU1OTgyfDA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"technology abstract\"},{\"id\":\"news-2\",\"description\":\"Code on a screen\",\"imageUrl\":\"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2RlJTIwc2NyZWVufGVufDB8fHx8MTc2MTgzMTkzMHww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"code screen\"},{\"id\":\"news-3\",\"description\":\"Server room\",\"imageUrl\":\"https://images.unsplash.com/photo-1691435828932-911a7801adfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxzZXJ2ZXIlMjByb29tfGVufDB8fHx8MTc2MTgwNjI3N3ww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"server room\"},{\"id\":\"news-4\",\"description\":\"Team meeting around a whiteboard\",\"imageUrl\":\"https://images.unsplash.com/photo-1631203928521-bde1e727e8b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx0ZWFtJTIwbWVldGluZ3xlbnwwfHx8fDE3NjE4MjgzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"team meeting\"},{\"id\":\"event-1\",\"description\":\"Conference hall with people\",\"imageUrl\":\"https://images.unsplash.com/photo-1575029644286-efb9039cac46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxjb25mZXJlbmNlJTIwaGFsbHxlbnwwfHx8fDE3NjE4NjgxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"conference hall\"},{\"id\":\"event-2\",\"description\":\"Person speaking at a podium\",\"imageUrl\":\"https://images.unsplash.com/photo-1758507595623-811a2ea5cb7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzcGVha2VyJTIwcG9kaXVtfGVufDB8fHx8MTc2MTg5OTM5N3ww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"speaker podium\"},{\"id\":\"event-3\",\"description\":\"Workshop with people collaborating\",\"imageUrl\":\"https://images.unsplash.com/photo-1649252504279-b8a8480e8875?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx3b3Jrc2hvcCUyMGNvbGxhYm9yYXRpb258ZW58MHx8fHwxNzYxODY1Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"workshop collaboration\"},{\"id\":\"project-1\",\"description\":\"Diagram of a complex system\",\"imageUrl\":\"https://images.unsplash.com/photo-1708807524676-86a7a4d42d2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxzeXN0ZW0lMjBkaWFncmFtfGVufDB8fHx8MTc2MTg5OTM5N3ww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"system diagram\"},{\"id\":\"project-2\",\"description\":\"Data visualization dashboard\",\"imageUrl\":\"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxkYXRhJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc2MTg0Njc0MHww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"data dashboard\"},{\"id\":\"project-3\",\"description\":\"Robotics arm in a lab\",\"imageUrl\":\"https://images.unsplash.com/photo-1624855538737-e49987b57f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxyb2JvdGljcyUyMGxhYnxlbnwwfHx8fDE3NjE4OTkzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"robotics lab\"},{\"id\":\"author-1\",\"description\":\"Portrait of a man\",\"imageUrl\":\"https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjE4ODE5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"man portrait\"},{\"id\":\"author-2\",\"description\":\"Portrait of a woman\",\"imageUrl\":\"https://images.unsplash.com/photo-1592621385612-4d7129426394?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MTgwMzQ2MHww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"woman portrait\"},{\"id\":\"partner-1\",\"description\":\"Abstract logo 1\",\"imageUrl\":\"https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxvZ298ZW58MHx8fHwxNzYxNzk4NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"abstract logo\"},{\"id\":\"partner-2\",\"description\":\"Abstract logo 2\",\"imageUrl\":\"https://images.unsplash.com/photo-1661348027215-08382c6628ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHx0ZWNoJTIwbG9nb3xlbnwwfHx8fDE3NjE4OTE0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"tech logo\"},{\"id\":\"partner-3\",\"description\":\"Abstract logo 3\",\"imageUrl\":\"https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbG9nb3xlbnwwfHx8fDE3NjE4NTAzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"minimalist logo\"},{\"id\":\"partner-4\",\"description\":\"Abstract logo 4\",\"imageUrl\":\"https://images.unsplash.com/photo-1713176988815-47bb84f325b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjBsb2dvfGVufDB8fHx8MTc2MTgwNzg4OHww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"corporate logo\"},{\"id\":\"partner-5\",\"description\":\"Abstract logo 5\",\"imageUrl\":\"https://images.unsplash.com/photo-1761459712269-566f574c54e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxnZW9tZXRyaWMlMjBsb2dvfGVufDB8fHx8MTc2MTgwODYxNXww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"geometric logo\"},{\"id\":\"partner-6\",\"description\":\"Abstract logo 6\",\"imageUrl\":\"https://images.unsplash.com/photo-1663124178667-28b3776d7c15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxuYXR1cmUlMjBsb2dvfGVufDB8fHx8MTc2MTgyNTI2N3ww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"nature logo\"}]}"));}}),
"[project]/src/lib/placeholder-images.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "PlaceHolderImages": (()=>PlaceHolderImages)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/placeholder-images.json (json)");
;
const PlaceHolderImages = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$json__$28$json$29$__["default"].placeholderImages;
}}),
"[project]/src/lib/mock-data.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "events": (()=>events),
    "news": (()=>news),
    "partners": (()=>partners),
    "projects": (()=>projects)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/placeholder-images.ts [app-route] (ecmascript)");
;
;
const findImage = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PlaceHolderImages"].find((img)=>img.id === id) || {
        imageUrl: '',
        imageHint: ''
    };
const news = [
    {
        id: '1',
        title: 'New Breakthrough in Scalable Data Architectures',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('New Breakthrough in Scalable Data Architectures'),
        excerpt: 'Our team has published a new paper on a novel method for creating highly scalable and resilient data architectures.',
        content: `<p>In a significant advancement for the field of data engineering, our research team has unveiled a groundbreaking methodology for designing and implementing data architectures that are not only highly scalable but also exceptionally resilient to failures. This new paradigm, detailed in our latest publication in the "Journal of Data Systems," addresses long-standing challenges in big data processing.</p>
    <h2>The Core Innovation</h2>
    <p>The core of our innovation lies in a dynamic resource allocation algorithm, codenamed "Project Hydra." Unlike traditional static allocation methods, Hydra intelligently adjusts computing and storage resources in real-time based on workload demands and system health. This ensures optimal performance and cost-efficiency, while proactively preventing bottlenecks.</p>
    <pre><code>// Example of Hydra's pseudo-code
function adjustResources(workload, system_health) {
  if (system_health.isDegraded) {
    // Proactively shift load to healthy nodes
    relocate_critical_tasks();
  }
  
  const required_resources = predict_resource_needs(workload);
  scale_cluster(required_resources);
}</code></pre>
    <h2>Implications for the Industry</h2>
    <p>This breakthrough has wide-ranging implications, from e-commerce platforms handling millions of transactions to scientific research institutions processing petabytes of data. "We believe this approach will set a new standard for data architecture," said Lead Researcher Dr. Evelyn Reed. "It's about moving from a reactive to a predictive and adaptive model of system management."</p>
    <blockquote>"It's about moving from a reactive to a predictive and adaptive model of system management."</blockquote>
    <p>Further testing and a reference implementation are expected to be released to the open-source community in the coming months.</p>`,
        imageUrl: findImage('news-1').imageUrl,
        imageHint: findImage('news-1').imageHint,
        author: {
            name: 'Dr. Evelyn Reed',
            avatarUrl: findImage('author-2').imageUrl
        },
        publishedAt: '2024-07-15T10:00:00Z'
    },
    {
        id: '2',
        title: 'Our Annual "Code for Tomorrow" Hackathon Was a Success',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Our Annual Code for Tomorrow Hackathon Was a Success'),
        excerpt: 'We hosted over 200 developers for a 48-hour hackathon focused on building solutions for a sustainable future.',
        content: '<p>The "Code for Tomorrow" hackathon concluded this past weekend, marking our most successful event to date. We were thrilled to welcome over 200 talented developers, designers, and data scientists who collaborated intensively over 48 hours. The goal: to create innovative technological solutions addressing critical sustainability challenges.</p><p>Projects ranged from an AI-powered platform for optimizing local food supply chains to a mobile app that helps consumers track and reduce their carbon footprint. The energy and creativity were palpable, and we were immensely impressed by the quality of the prototypes developed.</p><p>The winning team, "GreenStream," developed a real-time water usage monitoring system using IoT sensors and machine learning to detect leaks and inefficiencies in urban water networks. They took home the grand prize and will receive mentorship from our senior engineers to develop their project further.</p>',
        imageUrl: findImage('news-2').imageUrl,
        imageHint: findImage('news-2').imageHint,
        author: {
            name: 'Mark Chen',
            avatarUrl: findImage('author-1').imageUrl
        },
        publishedAt: '2024-06-28T14:30:00Z'
    },
    {
        id: '3',
        title: 'DataFlow Architect Partners with QuantumLeap Inc.',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('DataFlow Architect Partners with QuantumLeap Inc'),
        excerpt: 'A new strategic partnership to explore the intersection of quantum computing and big data analytics.',
        content: '<p>We are excited to announce a strategic partnership with QuantumLeap Inc., a pioneer in the quantum computing space. This collaboration aims to explore how quantum algorithms can be applied to solve some of the most complex problems in big data analytics, which are intractable for classical computers.</p><p>Our joint research will initially focus on optimization problems in logistics and finance, as well as enhancing machine learning models. DataFlow Architect will provide the data infrastructure and expertise in large-scale data processing, while QuantumLeap Inc. will bring their cutting-edge quantum hardware and algorithmic knowledge to the table.</p>',
        imageUrl: findImage('news-3').imageUrl,
        imageHint: findImage('news-3').imageHint,
        author: {
            name: 'Dr. Evelyn Reed',
            avatarUrl: findImage('author-2').imageUrl
        },
        publishedAt: '2024-05-20T09:00:00Z'
    },
    {
        id: '4',
        title: 'Announcing the "Dream Academy" Initiative',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Announcing the Dream Academy Initiative'),
        excerpt: 'A new mentorship program designed to empower the next generation of tech leaders from underrepresented backgrounds.',
        content: '<p>Today, we proudly launch the "Dream Academy," a comprehensive mentorship and training initiative. The program is specifically designed to provide opportunities, skills, and networks to aspiring tech professionals from communities that have been historically underrepresented in the industry.</p><p>Participants will be paired with senior mentors from our team, attend exclusive workshops, and gain hands-on experience by contributing to real-world projects. We believe that talent is everywhere, but opportunity is not, and the Dream Academy is our commitment to helping bridge that gap.</p>',
        imageUrl: findImage('news-4').imageUrl,
        imageHint: findImage('news-4').imageHint,
        author: {
            name: 'Mark Chen',
            avatarUrl: findImage('author-1').imageUrl
        },
        publishedAt: '2024-04-10T11:00:00Z'
    }
];
const events = [
    {
        id: '1',
        title: 'Summer Camp: AI & Machine Learning',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Summer Camp AI and Machine Learning'),
        excerpt: 'An intensive, week-long summer camp for high school students passionate about artificial intelligence.',
        content: '<p>Join us for our annual AI & Machine Learning Summer Camp! This is a unique opportunity for high school students to dive deep into the world of AI. Over one week, participants will learn the fundamentals of machine learning, neural networks, and data science from our expert engineers and researchers.</p><h2>What You\'ll Learn</h2><ul><li>Python for Data Science</li><li>Fundamentals of Supervised and Unsupervised Learning</li><li>Building and Training Neural Networks with TensorFlow</li><li>Ethics in AI</li></ul><p>The camp culminates in a team-based project where students will build and present their own AI application. No prior experience is required, just a strong curiosity and a passion for technology.</p>',
        imageUrl: findImage('event-1').imageUrl,
        imageHint: findImage('event-1').imageHint,
        date: '2024-08-05T09:00:00Z',
        location: 'Main Campus & Online'
    },
    {
        id: '2',
        title: 'Erasmus+ Info Session: Opportunities Abroad',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Erasmus Info Session Opportunities Abroad'),
        excerpt: 'Learn about the exciting opportunities for research and study abroad through the Erasmus+ program.',
        content: '<p>Are you interested in expanding your horizons through international experience? Attend our info session on the Erasmus+ program. We will cover the application process, available partner institutions, and funding opportunities for students and staff.</p><p>Hear from past participants about their experiences and get your questions answered by our international relations team. This is a must-attend event for anyone considering a semester or research period abroad.</p>',
        imageUrl: findImage('event-2').imageUrl,
        imageHint: findImage('event-2').imageHint,
        date: '2024-09-12T15:00:00Z',
        location: 'Virtual Event'
    },
    {
        id: '3',
        title: 'Leadership Workshop: Tech Innovation',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Leadership Workshop Tech Innovation'),
        excerpt: 'A two-day workshop for aspiring tech leaders on fostering innovation within teams and organizations.',
        content: '<p>This intensive workshop is designed for professionals moving into leadership roles within the tech industry. We will explore key strategies for driving innovation, managing high-performing technical teams, and navigating the rapidly evolving technology landscape.</p><h3>Topics Include:</h3><ul><li>Creating a Culture of Psychological Safety</li><li>Agile Methodologies for Radical Innovation</li><li>From Idea to MVP: A Practical Guide</li><li>Leading Technical Teams</li></ul>',
        imageUrl: findImage('event-3').imageUrl,
        imageHint: findImage('event-3').imageHint,
        date: '2024-10-18T09:00:00Z',
        location: 'Innovation Hub, Tech Park'
    }
];
const projects = [
    {
        id: '1',
        title: 'Project Hydra: Adaptive Data Systems',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Project Hydra Adaptive Data Systems'),
        excerpt: 'A research project focused on building self-healing and adaptive distributed data processing systems.',
        content: '<p>Project Hydra is at the forefront of our research efforts. The goal is to create a new generation of data systems that can automatically adapt to changing workloads and recover from failures without human intervention. By leveraging machine learning for predictive analysis of system behavior, Hydra aims to maximize uptime and performance efficiency. The project is currently in the advanced simulation phase, with a prototype deployment planned for next quarter.</p>',
        imageUrl: findImage('project-1').imageUrl,
        imageHint: findImage('project-1').imageHint,
        status: 'Ongoing',
        tags: [
            'Distributed Systems',
            'Machine Learning',
            'Data Architecture'
        ]
    },
    {
        id: '2',
        title: 'Future Narrative: Data Storytelling Platform',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('Future Narrative Data Storytelling Platform'),
        excerpt: 'An EU-funded project to develop an open-source platform for creating compelling, data-driven narratives.',
        content: '<p>In partnership with several European universities, the Future Narrative project seeks to democratize data journalism and communication. We are building an intuitive, web-based platform that allows users without a technical background to import data, generate visualizations, and weave them into interactive stories. The platform aims to empower journalists, researchers, and NGOs to communicate complex data insights effectively to a broader audience. The project is currently in public beta.</p>',
        imageUrl: findImage('project-2').imageUrl,
        imageHint: findImage('project-2').imageHint,
        status: 'Ongoing',
        tags: [
            'Data Visualization',
            'Open Source',
            'EU Project'
        ]
    },
    {
        id: '3',
        title: 'CityFlow: Urban Mobility Analysis',
        slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])('CityFlow Urban Mobility Analysis'),
        excerpt: 'A completed project that analyzed public transport data to help a major city optimize its bus network.',
        content: '<p>The CityFlow project was a successful collaboration with a municipal transport authority. Our team analyzed two years of anonymized ticketing and GPS data from the city\'s bus fleet. The insights generated helped the city to redesign several key routes, improving on-time performance by 15% and reducing operational costs by 8%. The models developed during this project have been published and serve as a case study for data-driven urban planning.</p>',
        imageUrl: findImage('project-3').imageUrl,
        imageHint: findImage('project-3').imageHint,
        status: 'Completed',
        tags: [
            'Data Analysis',
            'Urban Planning',
            'Smart Cities'
        ]
    }
];
const partners = [
    {
        id: '1',
        name: 'Innovate Corp',
        logoUrl: findImage('partner-1').imageUrl,
        website: '#'
    },
    {
        id: '2',
        name: 'Tech Solutions Ltd.',
        logoUrl: findImage('partner-2').imageUrl,
        website: '#'
    },
    {
        id: '3',
        name: 'QuantumLeap Inc.',
        logoUrl: findImage('partner-3').imageUrl,
        website: '#'
    },
    {
        id: '4',
        name: 'Data Insights Co.',
        logoUrl: findImage('partner-4').imageUrl,
        website: '#'
    },
    {
        id: '5',
        name: 'NextGen Systems',
        logoUrl: findImage('partner-5').imageUrl,
        website: '#'
    },
    {
        id: '6',
        name: 'GreenTech Foundation',
        logoUrl: findImage('partner-6').imageUrl,
        website: '#'
    }
];
}}),
"[project]/src/app/api/projects/[slug]/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "GET": (()=>GET)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/mock-data.ts [app-route] (ecmascript)");
;
;
async function GET(request, { params }) {
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["projects"].find((item)=>item.slug === params.slug);
    if (project) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(project);
    }
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"]('Not Found', {
        status: 404
    });
}
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__569f36f9._.js.map