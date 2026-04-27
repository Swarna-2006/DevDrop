import { TemplateData } from "../store/useEditorStore"

export const templates: { name: string; data: TemplateData }[] = [

/* 💎 1. TECH BUSINESS (Optitech Style - Fixed Alignment) */
{
  name: "Premium Landing",
  data: {
    nodes: {
      "nav": {
        id: "nav", type: "box", content: "FORGE.AI",
        styles: { backgroundColor: "#ffffff", borderBottom: "1px solid #e2e8f0", color: "#1e40af", fontWeight: "900", padding: "0 40px", textAlign: "left" },
        x: 0, y: 0, width: 800, height: 70, zIndex: 1
      },
      "h1": {
        id: "h1", type: "heading", content: "IT Solutions for\nyour Business",
        styles: { fontSize: "56px", color: "#0f172a", fontWeight: "900", lineHeight: "1.1", letterSpacing: "-2px", textAlign: "left" },
        x: 40, y: 130, width: 450, height: 130, zIndex: 2
      },
      "t1": {
        id: "t1", type: "text", content: "Innovating the way you work with smart infrastructure and cloud-native scaling solutions.",
        styles: { color: "#475569", fontSize: "18px", lineHeight: "1.6", textAlign: "left" },
        x: 40, y: 280, width: 420, height: 60, zIndex: 2
      },
      "btn": {
        id: "btn", type: "button", content: "Learn more",
        styles: { backgroundColor: "#1e40af", color: "#ffffff", borderRadius: "30px", fontWeight: "bold", textAlign: "center" },
        x: 40, y: 370, width: 160, height: 50, zIndex: 2
      },
      "hero-img": {
        id: "hero-img", type: "box", content: "",
        styles: { 
          backgroundImage: "url('https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80')", 
          backgroundSize: "cover", borderRadius: "24px", border: "10px solid #f8fafc", boxShadow: "0 20px 50px rgba(0,0,0,0.1)"
        },
        x: 500, y: 110, width: 260, height: 340, zIndex: 1
      }
    },
    rootNodes: ["nav", "h1", "t1", "btn", "hero-img"],
    pageSettings: { backgroundColor: "#ffffff", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 2. MODERN LOGIN (Centered Card Alignment) */
{
  name: "Login UI",
  data: {
    nodes: {
      "bg-grad": {
        id: "bg-grad", type: "box", content: "",
        styles: { background: "radial-gradient(circle at top right, #2563eb, #1e3a8a)" },
        x: 0, y: 0, width: 800, height: 500, zIndex: 0
      },
      "login-card": {
        id: "login-card", type: "box", content: "",
        styles: { backgroundColor: "#ffffff", borderRadius: "24px", boxShadow: "0 25px 50px rgba(0,0,0,0.25)" },
        x: 250, y: 50, width: 300, height: 400, zIndex: 1
      },
      "h1": {
        id: "h1", type: "heading", content: "Login",
        styles: { fontSize: "32px", color: "#334155", textAlign: "center", fontWeight: "800" },
        x: 250, y: 90, width: 300, height: 40, zIndex: 2
      },
      "user-field": {
        id: "user-field", type: "box", content: "👤 Username",
        styles: { backgroundColor: "#f1f5f9", borderRadius: "30px", color: "#94a3b8", padding: "0 20px", fontSize: "14px", textAlign: "left" },
        x: 275, y: 160, width: 250, height: 45, zIndex: 2
      },
      "pass-field": {
        id: "pass-field", type: "box", content: "🔒 Password",
        styles: { backgroundColor: "#f1f5f9", borderRadius: "30px", color: "#94a3b8", padding: "0 20px", fontSize: "14px", textAlign: "left" },
        x: 275, y: 220, width: 250, height: 45, zIndex: 2
      },
      "login-btn": {
        id: "login-btn", type: "button", content: "LOG IN",
        styles: { background: "linear-gradient(90deg, #fbbf24, #f472b6)", color: "#ffffff", borderRadius: "30px", fontWeight: "bold", textAlign: "center" },
        x: 275, y: 310, width: 250, height: 50, zIndex: 2
      }
    },
    rootNodes: ["bg-grad", "login-card", "h1", "user-field", "pass-field", "login-btn"],
    pageSettings: { backgroundColor: "#1e3a8a", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 3. CREATIVE PORTFOLIO (Joy Seno Inspired - Clean Split) */
{
  name: "Portfolio",
  data: {
    nodes: {
      "dark-header": {
        id: "dark-header", type: "box", content: "",
        styles: { backgroundColor: "#111111", borderRadius: "0 0 120px 0" },
        x: 0, y: 0, width: 800, height: 320, zIndex: 0
      },
      "h1": {
        id: "h1", type: "heading", content: "Hello, I'm Stark\nUI/UX Designer",
        styles: { color: "#ffffff", fontSize: "44px", fontWeight: "900", lineHeight: "1.1", textAlign: "left" },
        x: 60, y: 100, width: 400, height: 110, zIndex: 2
      },
      "hero-person": {
        id: "hero-person", type: "box", content: "",
        styles: { backgroundImage: "url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80')", backgroundSize: "cover", borderRadius: "0 0 40px 0" },
        x: 520, y: 0, width: 280, height: 320, zIndex: 1
      },
      "section-h": {
        id: "section-h", type: "heading", content: "My Services",
        styles: { fontSize: "28px", fontWeight: "900", color: "#111111", borderBottom: "5px solid #fbbf24", textAlign: "left" },
        x: 60, y: 360, width: 180, height: 45, zIndex: 1
      },
      "service-1": {
        id: "service-1", type: "box", content: "App Design",
        styles: { border: "2px solid #fbbf24", borderRadius: "100%", textAlign: "center", fontWeight: "bold", color: "#fbbf24" },
        x: 60, y: 420, width: 100, height: 100, zIndex: 1
      }
    },
    rootNodes: ["dark-header", "h1", "hero-person", "section-h", "service-1"],
    pageSettings: { backgroundColor: "#ffffff", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 4. LUXURY RESTAURANT (Restfood Inspired - Overlay Alignment) */
{
  name: "Restaurant",
  data: {
    nodes: {
      "hero-bg": {
        id: "hero-bg", type: "box", content: "",
        styles: { backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80')", backgroundSize: "cover", backgroundPosition: "center" },
        x: 0, y: 0, width: 800, height: 500, zIndex: 0
      },
      "overlay": {
        id: "overlay", type: "box", content: "",
        styles: { background: "rgba(0,0,0,0.7)" },
        x: 0, y: 0, width: 800, height: 500, zIndex: 1
      },
      "h1": {
        id: "h1", type: "heading", content: "BEST QUALITY\nFOOD",
        styles: { fontSize: "68px", color: "#ffffff", fontWeight: "900", lineHeight: "1", letterSpacing: "-2px", textAlign: "left" },
        x: 60, y: 130, width: 500, height: 150, zIndex: 2
      },
      "t1": {
        id: "t1", type: "text", content: "Discover a world of exquisite flavors crafted by our award-winning chefs using organic ingredients.",
        styles: { color: "#d1d5db", fontSize: "16px", lineHeight: "1.6", textAlign: "left" },
        x: 60, y: 290, width: 420, height: 60, zIndex: 2
      },
      "btn": {
        id: "btn", type: "button", content: "BOOK A TABLE",
        styles: { backgroundColor: "#fbbf24", color: "#000000", borderRadius: "4px", fontWeight: "900", textAlign: "center" },
        x: 60, y: 380, width: 200, height: 50, zIndex: 2
      }
    },
    rootNodes: ["hero-bg", "overlay", "h1", "t1", "btn"],
    pageSettings: { backgroundColor: "#000000", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 5. FASHION E-COMMERCE (Pakhi Style - Centered Text) */
{
  name: "E-commerce",
  data: {
    nodes: {
      "nav": {
        id: "nav", type: "box", content: "PAKHI   |   HOME   DRESSES   BAGS   CONTACT",
        styles: { backgroundColor: "#1e293b", color: "#fff", padding: "0 20px", fontSize: "12px", fontWeight: "bold", textAlign: "left" },
        x: 0, y: 0, width: 800, height: 60, zIndex: 1
      },
      "hero": {
        id: "hero", type: "box", content: "",
        styles: { backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80')", backgroundSize: "cover", backgroundPosition: "center" },
        x: 0, y: 60, width: 800, height: 340, zIndex: 0
      },
      "h1": {
        id: "h1", type: "heading", content: "Shopping Place For Girls",
        styles: { fontSize: "40px", color: "#ffffff", fontWeight: "800", textAlign: "center" },
        x: 100, y: 140, width: 600, height: 60, zIndex: 2
      },
      "btn": {
        id: "btn", type: "button", content: "ALL PRODUCTS",
        styles: { backgroundColor: "#f43f5e", color: "#ffffff", borderRadius: "4px", textAlign: "center", fontWeight: "bold" },
        x: 300, y: 240, width: 200, height: 50, zIndex: 2
      },
      "section-h": {
        id: "section-h", type: "heading", content: "Featured Items",
        styles: { fontSize: "32px", color: "#475569", textAlign: "center", fontWeight: "800" },
        x: 100, y: 420, width: 600, height: 50, zIndex: 1
      }
    },
    rootNodes: ["nav", "hero", "h1", "btn", "section-h"],
    pageSettings: { backgroundColor: "#f8fafc", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 6. BLOG GRID (Perfect Card Distribution) */
{
  name: "Blog",
  data: {
    nodes: {
      "h1": {
        id: "h1", type: "heading", content: "MY BLOG",
        styles: { fontSize: "36px", textAlign: "center", fontWeight: "900", color: "#22c55e", borderBottom: "4px solid #22c55e" },
        x: 300, y: 40, width: 200, height: 55, zIndex: 1
      },
      "post-1": {
        id: "post-1", type: "box", content: "Latest Trend In Business",
        styles: { backgroundColor: "#ffffff", borderRadius: "12px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", padding: "20px", fontWeight: "bold", textAlign: "center" },
        x: 40, y: 130, width: 230, height: 320, zIndex: 1
      },
      "post-2": {
        id: "post-2", type: "box", content: "Latest Trend In Business",
        styles: { backgroundColor: "#ffffff", borderRadius: "12px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", padding: "20px", fontWeight: "bold", textAlign: "center" },
        x: 285, y: 130, width: 230, height: 320, zIndex: 1
      },
      "post-3": {
        id: "post-3", type: "box", content: "Latest Trend In Business",
        styles: { backgroundColor: "#ffffff", borderRadius: "12px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", padding: "20px", fontWeight: "bold", textAlign: "center" },
        x: 530, y: 130, width: 230, height: 320, zIndex: 1
      }
    },
    rootNodes: ["h1", "post-1", "post-2", "post-3"],
    pageSettings: { backgroundColor: "#ffffff", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 7. ENTERPRISE BUSINESS (Clean Tech Alignment) */
{
  name: "Business",
  data: {
    nodes: {
      "accent": {
        id: "accent", type: "box", content: "",
        styles: { backgroundColor: "#f0f9ff", borderRadius: "0 0 0 150px" },
        x: 350, y: 0, width: 450, height: 500, zIndex: 0
      },
      "h1": {
        id: "h1", type: "heading", content: "Scale your business\nwith Intelligence",
        styles: { fontSize: "52px", color: "#0c4a6e", fontWeight: "900", lineHeight: "1.1", textAlign: "left" },
        x: 60, y: 120, width: 450, height: 130, zIndex: 1
      },
      "btn": {
        id: "btn", type: "button", content: "Book a Demo",
        styles: { backgroundColor: "#0284c7", color: "#fff", borderRadius: "8px", fontWeight: "bold", textAlign: "center" },
        x: 60, y: 280, width: 180, height: 55, zIndex: 1
      }
    },
    rootNodes: ["accent", "h1", "btn"],
    pageSettings: { backgroundColor: "#ffffff", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 8. E-LEARNING (Classmate Style - Image & Text Row) */
{
  name: "Education",
  data: {
    nodes: {
      "bg-soft": {
        id: "bg-soft", type: "box", content: "",
        styles: { background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)" },
        x: 0, y: 0, width: 800, height: 500, zIndex: 0
      },
      "h1": {
        id: "h1", type: "heading", content: "Lets E-learning\nat your home",
        styles: { fontSize: "56px", fontWeight: "900", color: "#4338ca", letterSpacing: "-1px", textAlign: "left" },
        x: 60, y: 130, width: 420, height: 130, zIndex: 2
      },
      "student-img": {
        id: "student-img", type: "box", content: "",
        styles: { 
          backgroundImage: "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80')", 
          backgroundSize: "cover", borderRadius: "40px", border: "15px solid #ffffff", boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
        },
        x: 480, y: 60, width: 280, height: 380, zIndex: 1
      },
      "btn": {
        id: "btn", type: "button", content: "Apply now",
        styles: { backgroundColor: "#4338ca", color: "#ffffff", borderRadius: "30px", textAlign: "center", fontWeight: "bold" },
        x: 60, y: 340, width: 180, height: 50, zIndex: 2
      }
    },
    rootNodes: ["bg-soft", "h1", "student-img", "btn"],
    pageSettings: { backgroundColor: "#f5f3ff", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 9. CLEAN SIGNUP (Standard Form Stack) */
{
  name: "Signup",
  data: {
    nodes: {
      "card": {
        id: "card", type: "box", content: "",
        styles: { backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" },
        x: 240, y: 50, width: 320, height: 400, zIndex: 1
      },
      "h1": {
        id: "h1", type: "heading", content: "Sign up",
        styles: { fontSize: "32px", textAlign: "center", color: "#111827", fontWeight: "700" },
        x: 240, y: 90, width: 320, height: 50, zIndex: 2
      },
      "input-1": {
        id: "input-1", type: "box", content: "Email address",
        styles: { borderBottom: "1px solid #d1d5db", color: "#9ca3af", padding: "0 10px", textAlign: "left" },
        x: 260, y: 170, width: 280, height: 45, zIndex: 2
      },
      "btn": {
        id: "btn", type: "button", content: "Create account",
        styles: { backgroundColor: "#2563eb", color: "#ffffff", borderRadius: "6px", fontWeight: "bold", textAlign: "center" },
        x: 260, y: 320, width: 280, height: 50, zIndex: 2
      }
    },
    rootNodes: ["card", "h1", "input-1", "btn"],
    pageSettings: { backgroundColor: "#f9fafb", backgroundImage: "", fontFamily: "Inter" }
  }
},

/* 💎 10. APP SHOWCASE (Centered Mockup Alignment) */
{
  name: "App Landing",
  data: {
    nodes: {
      "h1": {
        id: "h1", type: "heading", content: "A Short and Compelling\nHeadline or App Title",
        styles: { fontSize: "42px", textAlign: "center", fontWeight: "900", color: "#0f172a", lineHeight: "1.1" },
        x: 100, y: 60, width: 600, height: 110, zIndex: 1
      },
      "phone-mock": {
        id: "phone-mock", type: "box", content: "",
        styles: { backgroundColor: "#111111", borderRadius: "40px", border: "12px solid #1e293b", boxShadow: "0 30px 60px rgba(0,0,0,0.3)" },
        x: 280, y: 190, width: 240, height: 290, zIndex: 1
      },
      "btn-store": {
        id: "btn-store", type: "button", content: "Get it on App Store",
        styles: { backgroundColor: "#000", color: "#fff", borderRadius: "10px", fontWeight: "bold", textAlign: "center" },
        x: 40, y: 220, width: 200, height: 55, zIndex: 1
      }
    },
    rootNodes: ["h1", "phone-mock", "btn-store"],
    pageSettings: { backgroundColor: "#ffffff", backgroundImage: "", fontFamily: "Inter" }
  }
}
]