import { DecisionSession, DecisionFormat } from "./types";

export const SAMPLE_DECISIONS: DecisionSession[] = [
  {
    id: "sample-1",
    title: "Switching from Marketing to Software Engineering",
    createdAt: new Date("2026-06-05T09:00:00Z").toISOString(),
    format: DecisionFormat.PROS_CONS,
    data: {
      decision: "Should I switch my career path from digital marketing to software engineering?",
      context: "I have 4 years of marketing experience, some self-taught Javascript knowledge, and can dedicate 15 hours a week to studying.",
      pros: [
        {
          id: "p1",
          text: "Higher Long-term Compensation",
          description: "Software engineering tracks average significantly higher entry and mid-level salary caps compared to general marketing roles.",
          weight: 5
        },
        {
          id: "p2",
          text: "Tangible Builder Satisfaction",
          description: "Creating tangible web applications provides instant feedback, satisfying a desire to build things rather than manage campaigns.",
          weight: 4
        },
        {
          id: "p3",
          text: "Remote Work Adaptability",
          description: "Engineering cultures are heavily optimized for asynchronous, remote-first workflows globally.",
          weight: 4
        },
        {
          id: "p4",
          text: "Inherent Problem-Solving Focus",
          description: "Moves day-to-day focus from creative messaging optimization to logic, architecture, and structural optimization.",
          weight: 3
        }
      ],
      cons: [
        {
          id: "c1",
          text: "Imposter Syndrome & High Learning Curve",
          description: "The initial transition is mentally exhausting and demands continuous learning of deep computer science fundamentals.",
          weight: 4
        },
        {
          id: "c2",
          text: "Short-term Income Reduction",
          description: "Starting as a junior developer or attending a boot camp may cause a 1-year dip in take-home pay compared to a mid-level marketer.",
          weight: 4
        },
        {
          id: "c3",
          text: "Saturated Junior Job Market",
          description: "While mid/senior demand is extremely high, landing the absolute first role requires deep networking and a standout portfolio.",
          weight: 3
        }
      ],
      verdict: "The career transition is highly favorable because the higher compensation caps and remote adaptability line up with your decade objectives. The immediate learning curve and junior-level entry saturation are significant but can be mitigated with your existing self-taught baseline and a structured 12-month study roadmap. Proceed, but treat the transition as a marathon rather than a quick sprint.",
      confidence: 82,
      factorsToConsider: [
        "12-month financial safety net (buffer of 6 months essential)",
        "Daily code practice commit habits"
      ]
    }
  },
  {
    id: "sample-2",
    title: "Relocate Office vs. Keep Remote Hybrid",
    createdAt: new Date("2026-06-06T14:30:00Z").toISOString(),
    format: DecisionFormat.COMPARISON,
    data: {
      decision: "Should we rent a central downtown co-working office space or maintain our fully remote-hybrid strategy?",
      bestOption: "Maintain Remote-Hybrid",
      confidence: 76,
      options: [
        {
          name: "Maintain Remote-Hybrid",
          summary: "Teams log in asynchronously, matching up for social sprints or rented hourly meeting spaces on-demand.",
          pros: ["Zero lease liability", "Higher candidate recruiting radius", "Eliminates daily commute stamina drain"],
          cons: ["Accidental siloing of teams", "Requires high-discipline asynchronous communication rules"]
        },
        {
          name: "Downtown Co-working Lease",
          summary: "A central 15-desk hot-desking setup in a vibrant downtown space with coffee, meeting rooms, and physical whiteboards.",
          pros: ["High serendipitous watercooler synergy", "Strong business presence/front for clients", "Structured separation of home/work life"],
          cons: ["Fixed $4,200 monthly cash drain", "Unfair commute times for suburban teammates"]
        }
      ],
      criteria: [
        {
          name: "Financial Efficiency",
          description: "The impact on long-term burn rate and capital runway preserved.",
          scores: {
            "Maintain Remote-Hybrid": 10,
            "Downtown Co-working Lease": 4
          },
          insights: "Remote saves $50,400 per year directly in rent, plus office snacks, utility, and insurance bills."
        },
        {
          name: "Collaboration Synergy",
          description: "Clarity of communication and speed of resolving complex design blocks.",
          scores: {
            "Maintain Remote-Hybrid": 6,
            "Downtown Co-working Lease": 9
          },
          insights: "Physical whiteboards and immediate direct feedback reduce multi-turn chat noise significantly."
        },
        {
          name: "Talent Acquisition",
          description: "The breadth and depth of target hires who can choose to join our team.",
          scores: {
            "Maintain Remote-Hybrid": 9,
            "Downtown Co-working Lease": 5
          },
          insights: "Renting a downtown office forces us to mostly recruit locally, closing doors to national talent."
        },
        {
          name: "Team Well-being",
          description: "Work-life balance, autonomy, and flexibility.",
          scores: {
            "Maintain Remote-Hybrid": 8,
            "Downtown Co-working Lease": 7
          },
          insights: "Hybrid scores high for freedom, but individuals occasional complain of social isolation. Downtown space offers community but forces mandatory commute hours."
        }
      ],
      verdict: "Maintain Remote-Hybrid wins due to overwhelming capital preservation and unrestricted recruiting advantages. While downtown offices maximize immediate whiteboard collaboration, the fixed overhead is a massive liability for a growing company. To solve the collaboration gaps, invest 10% of the rent savings ($5,000/yr) into structured quarterly offsites and state-of-the-art interactive digital whiteboard software."
    }
  },
  {
    id: "sample-3",
    title: "Migrating App to Microservices Architecture",
    createdAt: new Date("2026-06-07T10:15:00Z").toISOString(),
    format: DecisionFormat.SWOT,
    data: {
      decision: "Should we migrate our monolithic backend node application to a distributed microservices architecture?",
      strengths: [
        {
          title: "Isolated Scalability",
          description: "High-load service modules (e.g., video processing) can scale out independently without duplicating memory-heavy API assets."
        },
        {
          title: "Fault Isolation Boundaries",
          description: "A crash or memory leak in the billing service will no longer take down the core authentication and gateway endpoints."
        },
        {
          title: "Technology Flexibility",
          description: "Individual services can migrate to Go or Rust for critical performance bottlenecks while holding Node for CRUD structures."
        }
      ],
      weaknesses: [
        {
          title: "Extreme Operational Overhead",
          description: "Demands complex orchestration (Kubernetes, Docker), distributed tracing (OpenTelemetry), and advanced API gateways."
        },
        {
          title: "Data Consistency Complexities",
          description: "Forces a transition from simple database transactions to eventual consistency models (Saga pattern, message queues)."
        },
        {
          title: "Difficult Local Debugging",
          description: "Developers must run multiple local containers or use mock configurations to trace single-flow actions."
        }
      ],
      opportunities: [
        {
          title: "Accelerated Team Autonomy",
          description: "Allows separate engineering pods to build, deploy, and own codebases independently without blocking release calendars."
        },
        {
          title: "Modern Multi-Cloud Redundancy",
          description: "Easily distributes separate container services across geography-specific instances for minimal latency and extreme compliance."
        }
      ],
      threats: [
        {
          title: "Security Attack Surface Expansion",
          description: "Densely increases internal network ingress points, requiring rigorous private network rules, service meshes, and secret rotations."
        },
        {
          title: "Latency Accumulation Risks",
          description: "Cascading network hops between microservice REST/gRPC contracts can degrade client response time if not heavily cached."
        }
      ],
      verdict: "A SWOT analysis reveals heavily balanced strengths and opportunities, but warns of catastrophic operational weaknesses for a small team. Transitioning is only recommended if the core engineering team is larger than 8 developers and monolithic deployment queue blockages are directly harming release speed. Otherwise, maintain a modular monolith format until product-market scale is truly proven.",
      strategicAdvice: "Lease structural autonomy through a 'modular monolith' (clear folder separation of modules) before splitting databases. Avoid distributed microservices immediately; first, transition high-load functions into background workers (e.g. BullMQ) to relieve monolithic strain with 5% of the effort."
    }
  }
];
