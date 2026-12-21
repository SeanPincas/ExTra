// ======================================================
// LANDING PAGE
// Public entry page shown before login / register
// ======================================================

import { useRef, useState } from "react"
import { enterAsGuest } from "../../api/authAPI"
import { useAuth } from "../../context/AuthContext"
import styles from "./LandingPage.module.css"
import { Icons } from "../../utils/iconLibrary"
import logo from "../../assets/logo.webp"
import heroImage from "../../assets/bg-intro.webp"
import stepsImage from "../../assets/landing-steps.webp"
import ctaImage from "../../assets/landing-cta.webp"
import dashboardShot from "../../assets/landing-dashboard.webp"
import savingsShot from "../../assets/landing-savings.webp"
import remindersShot from "../../assets/landing-reminders.webp"

interface LandingPageProps {
    onLoginClick: () => void
    onRegisterClick: () => void
}

type SectionId = "top" | "features" | "preview" | "how"

const FEATURES = [
    {
        icon: Icons.wallet,
        title: "Track Entries",
        text: "Record what you earn and spend in seconds, and keep it all organized.",
    },
    {
        icon: Icons.chart,
        title: "See Insights",
        text: "Clear charts and a calendar show where your money goes over time.",
    },
    {
        icon: Icons.savings,
        title: "Reach Your Goals",
        text: "Set a savings goal, follow your progress and never miss a bill.",
    },
]

// Two features that get a closer look, each beside a real screenshot
const DEEP_DIVES = [
    {
        eyebrow: "Savings",
        title: "Reach Your Savings Goal",
        text: "Set a target once. Your own savings entries move the bar, so there is nothing separate to keep up to date.",
        points: [
            "Progress built from real entries",
            "Percentage complete and amount left",
            "Your next payday in view",
        ],
        image: savingsShot,
        alt: "Savings progress tracker showing 60% of a 100,000 goal reached",
        imageFirst: true,
    },
    {
        eyebrow: "Reminders",
        title: "Never Miss a Bill",
        text: "Due dates and priorities keep your bills in front of you, and notifications follow what is actually happening in your account.",
        points: [
            "Due-date reminders with priority",
            "Notifications from your own activity",
            "Check items off as you pay them",
        ],
        image: remindersShot,
        alt: "Reminders panel listing upcoming bills with due dates and amounts",
        imageFirst: false,
    },
]

const HABITS = [
    {
        title: "Write it down as it happens",
        text: "Small spends are the ones that vanish. Catch them in the moment and the month explains itself.",
    },
    {
        title: "Look before you spend",
        text: "Check what is left while the choice is still in front of you, not after the money is gone.",
    },
    {
        title: "Give the goal a number",
        text: "Save more never happens. A number with a date does, because you can watch it move.",
    },
]

// Small tick used by the deep dive bullet lists
function CheckMark() {
    return (
        <svg
            className={styles.deepDiveCheck}
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
    )
}

function LandingPage({ onLoginClick, onRegisterClick }: LandingPageProps) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const { setAuthToken } = useAuth()
    const [isGuestLoading, setIsGuestLoading] = useState(false)
    const [guestError, setGuestError] = useState("")

    // Opens a throwaway demo workspace, the same one the auth pages offer.
    const handleGuestEntry = async () => {
        setIsGuestLoading(true)
        setGuestError("")

        try {
            const authData = await enterAsGuest()

            setAuthToken(authData.token)
        } catch (error: any) {
            setGuestError(
                error?.response?.data?.message ||
                error?.message ||
                "Could not open the guest workspace. Please try again."
            )
        } finally {
            setIsGuestLoading(false)
        }
    }

    // The body has overflow hidden, so the landing page scrolls inside its own container.
    const scrollToSection = (id: SectionId) => {
        const target = document.getElementById(`landing-${id}`)
        if (!target || !scrollRef.current) return

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        scrollRef.current.scrollTo({
            top: target.offsetTop - 64,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        })
    }

    return (
        <div ref={scrollRef} className={styles.landingScroll}>

            {/* ================= NAVBAR ================= */}
            <header className={styles.navWrap}>
                <nav className={styles.navBar} aria-label="Main">
                    <div className={styles.navLeft}>
                        <button
                            type="button"
                            className={styles.brandTitle}
                            onClick={() => scrollToSection("top")}
                        >
                            ExTra
                        </button>
                    </div>

                    <div className={styles.navCenter}>
                        <button
                            type="button"
                            className={styles.logoWrapper}
                            aria-label="Back to top"
                            onClick={() => scrollToSection("top")}
                        >
                            <img src={logo} alt="ExTra logo" className={styles.logoImage} />
                        </button>
                    </div>

                    <div className={styles.navRight}>
                        <div className={styles.navLinks}>
                            <button type="button" className={styles.navLink} onClick={() => scrollToSection("features")}>Features</button>
                            <button type="button" className={styles.navLink} onClick={() => scrollToSection("preview")}>Preview</button>
                            <button type="button" className={styles.navLink} onClick={() => scrollToSection("how")}>Habits</button>
                        </div>
                        <button
                            type="button"
                            className={`btnBase btnMatteDark ${styles.navButton}`}
                            onClick={onLoginClick}
                        >
                            Log in
                        </button>
                        <button
                            type="button"
                            className={`btnBase btnGreenSolid ${styles.navButton}`}
                            onClick={onRegisterClick}
                        >
                            Get Started
                        </button>
                    </div>
                </nav>
            </header>

            <main>

                {/* ================= HERO ================= */}
                <section
                    id="landing-top"
                    className={styles.hero}
                    style={{ "--hero-image": `url(${heroImage})` } as React.CSSProperties}
                >
                    <div className={styles.heroInner}>
                        <p className={styles.eyebrow}>ExTra · Your Everyday Expense Tracker</p>
                        <h1 className={`${styles.goldText} ${styles.heroTitle}`}>
                            Your Money,<br />Finally Clear.
                        </h1>
                        <p className={styles.heroText}>
                            Your salary, your bills, your savings. One place, a simple place to watch your money.
                        </p>

                        {guestError && (
                            <p className={styles.heroError} role="alert">{guestError}</p>
                        )}
                        <div className={styles.heroActions}>
                            <button
                                type="button"
                                className={`btnBase btnGreenSolid ${styles.largeButton}`}
                                onClick={onRegisterClick}
                            >
                                Get Started Free
                            </button>
                            <button
                                type="button"
                                className={`btnBase ${styles.largeButton} ${styles.goldOutlineButton}`}
                                onClick={handleGuestEntry}
                                disabled={isGuestLoading}
                            >
                                {isGuestLoading ? "Opening Demo..." : "Enter as Guest"}
                            </button>
                        </div>
                    </div>
                </section>

                {/* ================= FEATURES ================= */}
                <section id="landing-features" className={`${styles.section} ${styles.featuresSection}`}>
                    <div className={styles.sectionHeader}>
                        <h2 className={`${styles.goldText} ${styles.sectionTitle}`}>Everything in One Place</h2>
                        <p className={styles.sectionText}>Simple tools to track, understand and grow your money.</p>
                    </div>

                    <div className={styles.featureGrid}>
                        {FEATURES.map(({ icon: Icon, title, text }) => (
                            <article key={title} className={styles.featureCard}>
                                <span className={styles.featureIcon} aria-hidden="true">
                                    <Icon width={26} height={26} strokeWidth={1.6} />
                                </span>
                                <h3 className={styles.featureTitle}>{title}</h3>
                                <p className={styles.featureText}>{text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <hr className={styles.sectionDivider} />

                {/* ================= FEATURE DEEP DIVES ================= */}
                <section className={styles.deepDiveSection}>
                    {DEEP_DIVES.map(({ eyebrow, title, text, points, image, alt, imageFirst }) => {
                        const shot = (
                            <div key="shot" className={styles.deepDiveShot}>
                                <img src={image} alt={alt} className={styles.shotImage} />
                            </div>
                        )

                        const copy = (
                            <div key="copy" className={styles.deepDiveCopy}>
                                <span className={styles.deepDiveEyebrow}>{eyebrow}</span>
                                <h3 className={`${styles.goldText} ${styles.deepDiveTitle}`}>{title}</h3>
                                <p className={styles.deepDiveText}>{text}</p>
                                <ul className={styles.deepDiveList}>
                                    {points.map((point) => (
                                        <li key={point} className={styles.deepDiveItem}>
                                            <CheckMark />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )

                        return (
                            <div key={title} className={styles.deepDive}>
                                {imageFirst ? [shot, copy] : [copy, shot]}
                            </div>
                        )
                    })}
                </section>

                {/* ================= DASHBOARD PREVIEW ================= */}
                <section id="landing-preview" className={styles.previewBand}>
                    <div className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={`${styles.goldText} ${styles.sectionTitle}`}>See It All at a Glance</h2>
                            <p className={styles.sectionText}>Your totals, entries and insights, all on one screen.</p>
                        </div>

                        <div className={styles.previewFrame}>
                            <img
                                src={dashboardShot}
                                alt="The ExTra dashboard: totals and reminders on the left, the entry list in the middle, calendar heatmap and statistics on the right"
                                className={styles.previewImage}
                            />
                        </div>
                    </div>
                </section>

                {/* ================= HOW IT WORKS ================= */}
                <section id="landing-how" className={styles.stepsBand}>
                    <div className={styles.stepsInner}>
                        <div className={styles.stepsImageWrap}>
                            <img src={stepsImage} alt="Person reviewing finances at a laptop" className={styles.coverImage} />
                        </div>

                        <div className={styles.stepsCopy}>
                            <h2 className={styles.stepsTitle}>Awareness Beats<br />Willpower</h2>
                            <p className={styles.stepsText}>Three habits that make money easier to handle.</p>

                            <ol className={styles.stepsList}>
                                {HABITS.map((step, index) => (
                                    <li key={step.title} className={styles.step}>
                                        <span className={styles.stepNumber}>{index + 1}</span>
                                        <h3 className={styles.stepTitle}>{step.title}</h3>
                                        <p className={styles.stepText}>{step.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                    </div>
                </section>

                {/* ================= CTA BAND ================= */}
                <section className={styles.ctaBand}>
                    <div className={styles.ctaInner}>
                        <div className={styles.ctaCopy}>
                            <div className={styles.ctaText}>
                                <h2 className={styles.ctaTitle}>&ldquo;Wealth is built in habits, not in moments.&rdquo;</h2>
                                <p className={styles.ctaNote}>
                                    One of a hundred reminders in ExTra. A new one meets you on the dashboard each day.
                                </p>
                            </div>
                            <button
                                type="button"
                                className={`btnBase ${styles.largeButton} ${styles.goldSolidButton}`}
                                onClick={onRegisterClick}
                            >
                                Get Started Free
                            </button>
                        </div>
                        <div className={styles.ctaImageWrap}>
                            <img src={ctaImage} alt="Professional seated at a desk" className={styles.coverImage} />
                        </div>
                    </div>
                </section>
            </main>

            {/* ================= FOOTER ================= */}
            <footer className={styles.footer}>
                <div className={styles.footerInner}>
                    <div className={styles.footerTop}>
                        <div className={styles.footerBrand}>
                            <div className={styles.footerLogoRow}>
                                <img src={logo} alt="" className={styles.footerLogo} aria-hidden="true" />
                                <span className={`${styles.brandTitle} ${styles.footerBrandTitle}`}>ExTra</span>
                            </div>
                            <p className={styles.footerText}>A simple way to track your income, expenses and savings.</p>
                        </div>

                        <div className={styles.footerColumns}>
                            <div className={styles.footerColumn}>
                                <span className={styles.footerHeading}>Product</span>
                                <button type="button" className={styles.footerLink} onClick={() => scrollToSection("features")}>Features</button>
                                <button type="button" className={styles.footerLink} onClick={() => scrollToSection("preview")}>Preview</button>
                                <button type="button" className={styles.footerLink} onClick={() => scrollToSection("how")}>Habits</button>
                            </div>
                            <div className={styles.footerColumn}>
                                <span className={styles.footerHeading}>Account</span>
                                <button type="button" className={styles.footerLink} onClick={onLoginClick}>Log in</button>
                                <button type="button" className={styles.footerLink} onClick={onRegisterClick}>Create Account</button>
                            </div>
                            <div className={styles.footerColumn}>
                                <span className={styles.footerHeading}>Connect</span>
                                <a className={styles.footerLink} href="https://github.com/SeanPincas" target="_blank" rel="noreferrer">GitHub</a>
                                <a className={styles.footerLink} href="https://www.facebook.com/seanedward.pincas" target="_blank" rel="noreferrer">Facebook</a>
                                <a className={styles.footerLink} href="https://mail.google.com/mail/?view=cm&fs=1&to=seanpincas28@gmail.com" target="_blank" rel="noreferrer">Email</a>
                            </div>
                        </div>
                    </div>

                    <div className={styles.footerBottom}>
                        <span>© 2026 ExTra</span>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage
