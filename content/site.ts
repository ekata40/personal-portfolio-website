export const site = {
  name: "Digital Ekta", person: "Ekta Upadhyay", role: "AI Marketing Expert and Consultant",
  email: "meekata40@gmail.com", phone: "9803269190", address: "Shantigoreto, Chabahil, Kathmandu",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ektaupadhyay.com.np").replace(/\/+$/, ""),
  nav: [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/services", label: "Services" }, { href: "/blog", label: "Blog" }, { href: "/contact", label: "Contact" }]
};
