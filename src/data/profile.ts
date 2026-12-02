// Single source of truth for personal info used across the site.
// Years of experience are derived from CAREER_START so the copy never goes stale.

export const CAREER_START = new Date(2022, 8, 1) // Sep 2022 — first professional dev role

export const profile = {
    name: "Diego Santos",
    title: "Software Tester & Front-End Developer",
    location: "Perth, Australia",
    email: "diegosantosmtd@gmail.com",
    resumeUrl: "https://drive.google.com/file/d/1FlByfDIpioJo1BtzS-0R4JG2ub-NJgUR/view?usp=sharing",
    linkedin: "https://www.linkedin.com/in/diego-pereira-dos-santos-b7790218a/",
    github: "https://github.com/Diego-P-S",
    instagram: "https://www.instagram.com/diegocheers/",
}

export function yearsOfExperience(now: Date = new Date()): number {
    const months =
        (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth())
    return Math.max(1, Math.floor(months / 12))
}
