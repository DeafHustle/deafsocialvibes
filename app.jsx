const { useState, useEffect } = React;

// Main App Component
function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showLoadMore, setShowLoadMore] = useState(true);

  return (
    <div style={styles.app}>
      <Navbar />
      <Hero />
      <FeaturedArtist />
      <ContentFeed activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <Footer />
    </div>
  );
}

// Supabase client for auth state check
const supabaseClient = window.supabase ? window.supabase.createClient(
  'https://taaxjuqknnkoxwaejnyd.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRhYXhqdXFrbm5rb3h3YWVqbnlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1NjA5MTUsImV4cCI6MjA4NjEzNjkxNX0.9ICTa4KLni2mCAhV-MWsHX8g15ghYVrmZaWL7nT1hQc'
) : null;

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // Check login state
    if (supabaseClient) {
      supabaseClient.auth.getUser().then(({ data: { user } }) => {
        setIsLoggedIn(!!user);
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav style={{
      ...styles.navbar,
      background: scrolled || menuOpen ? 'rgba(15, 12, 41, 0.95)' : 'transparent',
      backdropFilter: scrolled || menuOpen ? 'blur(10px)' : 'none',
    }}>
      <div style={styles.navContainer}>
        <a href="/" style={styles.logo}>
          <span style={styles.handWave}>👋</span>
          DeafSocialVibes
        </a>

        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={styles.hamburger}
            aria-label="Toggle menu"
          >
            <span style={{
              ...styles.hamburgerLine,
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }} />
            <span style={{
              ...styles.hamburgerLine,
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              ...styles.hamburgerLine,
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }} />
          </button>
        )}

        {!isMobile && (
          <div style={styles.navLinks}>
            <a href="/" style={styles.navLink}>Home</a>
            <a href="/events.html" style={styles.navLinkEvents}>
              <span style={styles.eventIcon}>🎉</span>
              Events
            </a>
            <a href="/live.html" style={styles.navLinkLive}>
              <span style={styles.liveIcon}>🔴</span>
              Live Streaming
            </a>
            {isLoggedIn ? (
              <a href="/dashboard.html" style={styles.navLinkAuth}>Profile</a>
            ) : (
              <>
                <a href="/signup.html" style={styles.navLinkAuth}>Sign Up</a>
                <a href="/login.html" style={styles.navLinkAuth}>Log In</a>
              </>
            )}
          </div>
        )}
      </div>

      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <a href="/" style={styles.mobileNavLink}>Home</a>
          <a href="/events.html" style={styles.mobileNavLinkPill}>
            <span style={styles.eventIcon}>🎉</span>
            Events
          </a>
          <a href="/live.html" style={styles.mobileNavLinkPill}>
            <span style={styles.liveIcon}>🔴</span>
            Live Streaming
          </a>
          {isLoggedIn ? (
            <a href="/dashboard.html" style={styles.mobileNavLink}>Profile</a>
          ) : (
            <>
              <a href="/signup.html" style={styles.mobileNavLink}>Sign Up</a>
              <a href="/login.html" style={styles.mobileNavLink}>Log In</a>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// Hero Component
function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.heroContent}>
        <h1 style={styles.heroTitle}>
          The ASL Content You've Been Waiting For
        </h1>
        <p style={styles.heroSubtitle}>
          67K+ community • Unlimited creative content • Deaf-first platform
        </p>
      </div>
      
      <div style={styles.heroCTA}>
        <a href="/events.html" style={styles.eventsButton}>
          <span style={{fontSize: '1.5rem', marginRight: '8px'}}>🎊</span>
          Check Out Our Events
        </a>
      </div>
    </section>
  );
}

// Featured Artist Component
function FeaturedArtist() {
  return (
    <section style={styles.featuredSection}>
      <div style={styles.featuredCard}>
        <div style={styles.featuredBadge}>🎵 FEATURED ARTIST</div>
        <h2 style={styles.featuredTitle}>DefStar</h2>
        <p style={styles.featuredSubtitle}>Deaf rapper & producer breaking barriers</p>
        
        <div style={styles.socialLinks}>
          <a href="https://soundcloud.com/officialdefstar" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>
            🎧 SoundCloud
          </a>
          <a href="https://www.youtube.com/@OfficialDefStar" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>
            📺 YouTube
          </a>
          <a href="https://www.instagram.com/officialdefstar/" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>
            📱 Instagram
          </a>
        </div>

        <div style={styles.artistCTA}>
          <p style={styles.artistCTAText}>
            🎤 Are you a deaf artist wanting to be featured?
          </p>
          <a href="https://www.instagram.com/deafsocialvibes/" target="_blank" rel="noopener noreferrer" style={styles.dmButton}>
            DM us on Instagram @DeafSocialVibes
          </a>
        </div>
      </div>
    </section>
  );
}

// Content Feed Component
function ContentFeed({ activeFilter, setActiveFilter }) {
  const [content, setContent] = useState(initialContent);
  const [loading, setLoading] = useState(false);

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setContent([...content, ...initialContent.slice(0, 4)]);
      setLoading(false);
    }, 1000);
  };

  const filteredContent = activeFilter === 'all' 
    ? content 
    : content.filter(item => item.category === activeFilter);

  return (
    <section style={styles.contentSection}>
      <div style={styles.contentHeader}>
        <h2 style={styles.sectionTitle}>Latest Content</h2>
        <FilterButtons activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      </div>

      <div style={styles.contentGrid}>
        {filteredContent.map((item, index) => (
          <ContentCard key={item.id} content={item} index={index} />
        ))}
      </div>

      {!loading && (
        <div style={styles.loadMoreContainer}>
          <button onClick={loadMore} style={styles.loadMoreButton}>
            Load More Content
          </button>
        </div>
      )}

      {loading && (
        <div style={styles.loadingSpinner}>Loading... 👋</div>
      )}
    </section>
  );
}

// Filter Buttons Component
function FilterButtons({ activeFilter, setActiveFilter }) {
  const filters = [
    { id: 'all', label: 'All', emoji: '🌟' },
    { id: 'comedy', label: 'Comedy', emoji: '😂' },
    { id: 'music', label: 'Music', emoji: '🎵' },
    { id: 'education', label: 'Education', emoji: '📚' },
    { id: 'lifestyle', label: 'Lifestyle', emoji: '✨' }
  ];

  return (
    <div style={styles.filterButtons}>
      {filters.map(filter => (
        <button
          key={filter.id}
          onClick={() => setActiveFilter(filter.id)}
          style={{
            ...styles.filterButton,
            ...(activeFilter === filter.id ? styles.filterButtonActive : {})
          }}
        >
          <span style={styles.filterEmoji}>{filter.emoji}</span>
          {filter.label}
        </button>
      ))}
    </div>
  );
}

// Content Card Component
function ContentCard({ content, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [embedLoaded, setEmbedLoaded] = useState(false);

  useEffect(() => {
    // Load Instagram embed script
    const script = document.createElement('script');
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Extract Instagram post ID from URL
  const getInstagramPostUrl = (embedUrl) => {
    const match = embedUrl.match(/\/(p|reel)\/([^\/]+)/);
    return match ? `https://www.instagram.com/${match[1]}/${match[2]}/` : embedUrl.replace('/embed', '');
  };

  const postUrl = getInstagramPostUrl(content.embedUrl);

  return (
    <div 
      style={{
        ...styles.contentCard,
        animationDelay: `${index * 0.1}s`,
        ...(isHovered ? styles.contentCardHover : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.cardEmbed}>
        <blockquote 
          className="instagram-media" 
          data-instgrm-captioned 
          data-instgrm-permalink={postUrl}
          data-instgrm-version="14"
          style={{
            background: '#FFF',
            border: '0',
            borderRadius: '3px',
            boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
            margin: '1px',
            maxWidth: '100%',
            minWidth: '326px',
            padding: '0',
            width: 'calc(100% - 2px)',
          }}
        >
        </blockquote>
      </div>
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle}>{content.title}</h3>
        <div style={styles.cardMeta}>
          <span>{content.creator}</span>
          <span>👁️ {content.views.toLocaleString()}</span>
          <span>❤️ {content.likes.toLocaleString()}</span>
        </div>
        <div style={styles.tags}>
          {content.tags.map(tag => (
            <span key={tag} style={styles.tag}>#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerBrand}>
          <h3 style={styles.footerLogo}>
            <span style={styles.handWave}>👋</span>
            DeafSocialVibes
          </h3>
          <p style={styles.footerTagline}>
            The premier platform for ASL content creators and the deaf community
          </p>
        </div>

        <div style={styles.footerLinks}>
          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Platform</h4>
            <a href="/" style={styles.footerLink}>Home</a>
            <a href="/live.html" style={styles.footerLink}>Live Streaming</a>
            <a href="/events.html" style={styles.footerLink}>Events</a>
            <a href="/about.html" style={styles.footerLink}>About</a>
            <a href="#" style={styles.footerLink}>Creators</a>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Community</h4>
            <a href="https://www.instagram.com/deafsocialvibes/" target="_blank" rel="noopener noreferrer" style={styles.footerLink}>Instagram</a>
            <a href="#" style={styles.footerLink}>TikTok</a>
            <a href="#" style={styles.footerLink}>YouTube</a>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Support</h4>
            <a href="/help.html" style={styles.footerLink}>Help Center</a>
            <a href="/contact.html" style={styles.footerLink}>Contact</a>
            <a href="/privacy.html" style={styles.footerLink}>Privacy</a>
          </div>
        </div>
      </div>

      <div style={styles.footerBottom}>
        <p>© 2026 DeafSocialVibes. All rights reserved.</p>
        <p>Built with ❤️ for the deaf community</p>
      </div>
    </footer>
  );
}

// Initial Content Data
const initialContent = [
  {
    id: -10,
    title: "Deaf Life & Culture",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 23600,
    likes: 1990,
    tags: ["life", "culture", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DPmTrfdkvxI/embed",
    thumbnail: "https://via.placeholder.com/400x600/06ffa5/000000?text=Deaf+Life"
  },
  {
    id: -6,
    title: "Deaf Culture Moments",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 24100,
    likes: 2050,
    tags: ["culture", "moments", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DQsCaxgEut5/embed",
    thumbnail: "https://via.placeholder.com/400x600/f72585/ffffff?text=Culture+Moments"
  },
  {
    id: -7,
    title: "ASL Community Love",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 26800,
    likes: 2340,
    tags: ["ASL", "community", "love"],
    embedUrl: "https://www.instagram.com/reel/DQ5KY0HEhZP/embed",
    thumbnail: "https://via.placeholder.com/400x600/7209b7/ffffff?text=Community+Love"
  },
  {
    id: -8,
    title: "Deaf Social Experience",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 20700,
    likes: 1790,
    tags: ["social", "experience", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DQeIm4akd8V/embed",
    thumbnail: "https://via.placeholder.com/400x600/560bad/ffffff?text=Social+Experience"
  },
  {
    id: -9,
    title: "Community Stories",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 18300,
    likes: 1520,
    tags: ["stories", "community", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DQFd8qBkn96/embed",
    thumbnail: "https://via.placeholder.com/400x600/3a0ca3/ffffff?text=Community+Stories"
  },
  {
    id: -5,
    title: "Deaf Social Connection",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 21200,
    likes: 1840,
    tags: ["connection", "social", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DQ-FuwUkgJ_/embed",
    thumbnail: "https://via.placeholder.com/400x600/4ecdc4/ffffff?text=Social+Connection"
  },
  {
    id: -4,
    title: "Deaf Community Vibes",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 19400,
    likes: 1670,
    tags: ["community", "vibes", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DRxUwn3AdFC/embed",
    thumbnail: "https://via.placeholder.com/400x600/ff6b6b/ffffff?text=Community+Vibes"
  },
  {
    id: 0,
    title: "Latest Community Highlights",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 15800,
    likes: 1250,
    tags: ["community", "highlights", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DTRU7ANgTk9/embed",
    thumbnail: "https://via.placeholder.com/400x600/ff1493/ffffff?text=Community+Highlights"
  },
  {
    id: -1,
    title: "ASL Vibes & Culture",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 22300,
    likes: 1890,
    tags: ["ASL", "culture", "vibes"],
    embedUrl: "https://www.instagram.com/reel/DSRjhTQkWUC/embed",
    thumbnail: "https://via.placeholder.com/400x600/00ffff/000000?text=ASL+Vibes"
  },
  {
    id: -2,
    title: "Deaf Social Moments",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 18900,
    likes: 1560,
    tags: ["social", "moments", "community"],
    embedUrl: "https://www.instagram.com/reel/DSBaCeeAeoG/embed",
    thumbnail: "https://via.placeholder.com/400x600/9d4edd/ffffff?text=Social+Moments"
  },
  {
    id: -3,
    title: "Latest Deaf Community Update",
    creator: "@deafsocialvibes",
    category: "lifestyle",
    views: 12500,
    likes: 980,
    tags: ["community", "update", "deaf"],
    embedUrl: "https://www.instagram.com/reel/DTJA0_Hkngu/embed",
    thumbnail: "https://via.placeholder.com/400x600/ff00ff/ffffff?text=Latest+Update"
  },
  {
    id: 1,
    title: "ASL Storytelling Magic",
    creator: "@aslstorytime",
    category: "education",
    views: 45200,
    likes: 3400,
    tags: ["ASL", "storytelling", "education"],
    embedUrl: "https://www.instagram.com/p/DDy7l9OJwJN/embed",
    thumbnail: "https://via.placeholder.com/400x600/6366f1/ffffff?text=ASL+Storytelling"
  },
  {
    id: 2,
    title: "Deaf Comedy Night",
    creator: "@deafcomedy",
    category: "comedy",
    views: 67800,
    likes: 5200,
    tags: ["comedy", "standup", "deaf"],
    embedUrl: "https://www.instagram.com/p/DDy2L20pQwu/embed",
    thumbnail: "https://via.placeholder.com/400x600/ec4899/ffffff?text=Comedy+Night"
  },
  {
    id: 3,
    title: "ASL Music Performance",
    creator: "@musicinsign",
    category: "music",
    views: 89300,
    likes: 7100,
    tags: ["music", "ASL", "performance"],
    embedUrl: "https://www.instagram.com/p/DDyvevpxoR1/embed",
    thumbnail: "https://via.placeholder.com/400x600/8b5cf6/ffffff?text=Music+Performance"
  },
  {
    id: 4,
    title: "Daily Sign Language Tips",
    creator: "@signwithjohn",
    category: "education",
    views: 34500,
    likes: 2800,
    tags: ["tips", "learning", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDyTSI9pCq5/embed",
    thumbnail: "https://via.placeholder.com/400x600/06b6d4/ffffff?text=Daily+Tips"
  },
  {
    id: 5,
    title: "Deaf Culture Explained",
    creator: "@deafculture101",
    category: "education",
    views: 56700,
    likes: 4300,
    tags: ["culture", "education", "deaf"],
    embedUrl: "https://www.instagram.com/p/DDxmPLnyiW2/embed",
    thumbnail: "https://via.placeholder.com/400x600/10b981/ffffff?text=Deaf+Culture"
  },
  {
    id: 6,
    title: "ASL Poetry Slam",
    creator: "@signpoet",
    category: "lifestyle",
    views: 43200,
    likes: 3900,
    tags: ["poetry", "art", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDw5NIOxr1H/embed",
    thumbnail: "https://via.placeholder.com/400x600/f59e0b/ffffff?text=Poetry+Slam"
  },
  {
    id: 7,
    title: "Deaf Life Hacks",
    creator: "@deaflifetips",
    category: "lifestyle",
    views: 78900,
    likes: 6100,
    tags: ["lifehacks", "tips", "deaf"],
    embedUrl: "https://www.instagram.com/p/DDwH2IBRh_n/embed",
    thumbnail: "https://via.placeholder.com/400x600/ef4444/ffffff?text=Life+Hacks"
  },
  {
    id: 8,
    title: "Sign Language Challenge",
    creator: "@aslchallenge",
    category: "comedy",
    views: 92400,
    likes: 8200,
    tags: ["challenge", "fun", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDvcmlUx9Lp/embed",
    thumbnail: "https://via.placeholder.com/400x600/a855f7/ffffff?text=ASL+Challenge"
  },
  {
    id: 9,
    title: "Deaf Fitness Journey",
    creator: "@deaffitness",
    category: "lifestyle",
    views: 51600,
    likes: 4700,
    tags: ["fitness", "health", "motivation"],
    embedUrl: "https://www.instagram.com/p/DDuo9rOR3bO/embed",
    thumbnail: "https://via.placeholder.com/400x600/14b8a6/ffffff?text=Fitness+Journey"
  },
  {
    id: 10,
    title: "ASL Song Translation",
    creator: "@songsinsign",
    category: "music",
    views: 105300,
    likes: 9400,
    tags: ["music", "translation", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDuDqpyREqc/embed",
    thumbnail: "https://via.placeholder.com/400x600/3b82f6/ffffff?text=Song+Translation"
  },
  {
    id: 11,
    title: "Deaf Parenting Tips",
    creator: "@deafparents",
    category: "lifestyle",
    views: 38900,
    likes: 3200,
    tags: ["parenting", "family", "tips"],
    embedUrl: "https://www.instagram.com/p/DDtYobBxfQN/embed",
    thumbnail: "https://via.placeholder.com/400x600/f97316/ffffff?text=Parenting+Tips"
  },
  {
    id: 12,
    title: "ASL Jokes That Hit Different",
    creator: "@aslfunny",
    category: "comedy",
    views: 71200,
    likes: 6300,
    tags: ["jokes", "comedy", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDssy-dRz_v/embed",
    thumbnail: "https://via.placeholder.com/400x600/d946ef/ffffff?text=ASL+Jokes"
  },
  {
    id: 13,
    title: "Learn ASL in 60 Seconds",
    creator: "@quicksign",
    category: "education",
    views: 127800,
    likes: 11200,
    tags: ["learning", "quick", "ASL"],
    embedUrl: "https://www.instagram.com/p/DDsHH0lRoQH/embed",
    thumbnail: "https://via.placeholder.com/400x600/22c55e/ffffff?text=Learn+ASL+Fast"
  }
];

// Styles Object
const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    position: 'relative',
  },

  // Navbar Styles
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: '1rem 0',
    transition: 'all 0.3s ease',
  },

  navContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#00ffff',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontFamily: "'Archivo Black', sans-serif",
  },

  handWave: {
    display: 'inline-block',
    animation: 'wave 2s ease-in-out infinite',
  },

  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },

  navLink: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'color 0.3s',
    cursor: 'pointer',
  },

  navLinkEvents: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, rgba(255, 0, 255, 0.2), rgba(0, 255, 255, 0.2))',
    border: '1px solid rgba(255, 0, 255, 0.3)',
  },

  navLinkLive: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, rgba(255, 0, 255, 0.2), rgba(0, 255, 255, 0.2))',
    border: '1px solid rgba(255, 0, 255, 0.3)',
  },

  navLinkAuth: {
    color: '#00ff9d',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s',
    cursor: 'pointer',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    border: '1px solid rgba(0, 255, 157, 0.4)',
  },

  liveIcon: {
    fontSize: '1.2rem',
  },

  eventIcon: {
    fontSize: '1.2rem',
  },

  // Hamburger Menu Styles
  hamburger: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '5px',
    width: '32px',
    height: '32px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '2px',
    zIndex: 1001,
  },

  hamburgerLine: {
    display: 'block',
    width: '100%',
    height: '3px',
    background: '#00ffff',
    borderRadius: '2px',
    transition: 'all 0.3s ease',
  },

  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '2rem 1.5rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  },

  mobileNavLink: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: '500',
    padding: '0.75rem 1.5rem',
    width: '100%',
    textAlign: 'center',
    borderRadius: '12px',
    transition: 'background 0.3s',
  },

  mobileNavLinkPill: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, rgba(255, 0, 255, 0.2), rgba(0, 255, 255, 0.2))',
    border: '1px solid rgba(255, 0, 255, 0.3)',
    width: '100%',
    textAlign: 'center',
  },

  // Hero Styles
  hero: {
    paddingTop: '120px',
    paddingBottom: '80px',
    textAlign: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '120px 2rem 80px',
  },

  heroContent: {
    marginBottom: '3rem',
  },

  heroTitle: {
    fontSize: '4rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
    background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: '1.2',
    fontFamily: "'Archivo Black', sans-serif",
  },

  heroSubtitle: {
    fontSize: '1.5rem',
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
  },

  heroCTA: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginTop: '2rem',
  },

  eventsButton: {
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #ff00ff, #00ffff)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    boxShadow: '0 10px 30px rgba(255, 0, 255, 0.3)',
  },

  // Featured Artist Styles
  featuredSection: {
    maxWidth: '1200px',
    margin: '0 auto 80px',
    padding: '0 2rem',
  },

  featuredCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '24px',
    padding: '3rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    textAlign: 'center',
  },

  featuredBadge: {
    display: 'inline-block',
    padding: '0.5rem 1.5rem',
    background: 'linear-gradient(135deg, #ff00ff, #00ffff)',
    borderRadius: '50px',
    fontSize: '0.9rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
  },

  featuredTitle: {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    fontFamily: "'Archivo Black', sans-serif",
  },

  featuredSubtitle: {
    fontSize: '1.3rem',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '2rem',
  },

  socialLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  },

  socialButton: {
    padding: '0.75rem 1.5rem',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '50px',
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s',
    cursor: 'pointer',
  },

  artistCTA: {
    marginTop: '2.5rem',
    paddingTop: '2.5rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  },

  artistCTAText: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    color: 'rgba(255, 255, 255, 0.9)',
  },

  dmButton: {
    display: 'inline-block',
    padding: '1rem 2rem',
    background: 'linear-gradient(135deg, #ff00ff, #ff0080)',
    borderRadius: '50px',
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: '600',
    transition: 'all 0.3s',
    boxShadow: '0 10px 30px rgba(255, 0, 255, 0.3)',
  },

  // Content Section Styles
  contentSection: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem 80px',
  },

  contentHeader: {
    marginBottom: '3rem',
  },

  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '2rem',
    textAlign: 'center',
    fontFamily: "'Archivo Black', sans-serif",
  },

  filterButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },

  filterButton: {
    padding: '0.75rem 1.5rem',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '50px',
    color: 'white',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },

  filterButtonActive: {
    background: 'linear-gradient(135deg, #ff00ff, #00ffff)',
    border: '1px solid transparent',
  },

  filterEmoji: {
    fontSize: '1.2rem',
  },

  contentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },

  contentCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s',
    animation: 'fadeInUp 0.6s ease-out',
    cursor: 'pointer',
  },

  contentCardHover: {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 0, 255, 0.3)',
  },

  cardThumbnail: {
    width: '100%',
    height: '500px',
    background: 'rgba(0, 0, 0, 0.3)',
    position: 'relative',
    overflow: 'hidden',
  },

  cardEmbed: {
    width: '100%',
    minHeight: '400px',
    background: 'rgba(0, 0, 0, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  cardContent: {
    padding: '1.5rem',
  },

  cardTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
    color: 'white',
  },

  cardMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: '1rem',
  },

  tags: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },

  tag: {
    padding: '0.25rem 0.75rem',
    background: 'rgba(0, 255, 255, 0.1)',
    border: '1px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '50px',
    fontSize: '0.85rem',
    color: '#00ffff',
  },

  loadMoreContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '3rem',
  },

  loadMoreButton: {
    padding: '1rem 3rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '50px',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },

  loadingSpinner: {
    textAlign: 'center',
    fontSize: '1.5rem',
    padding: '2rem',
    color: '#00ffff',
  },

  // Footer Styles
  footer: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '4rem 2rem 2rem',
    marginTop: '4rem',
  },

  footerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: '3rem',
    marginBottom: '3rem',
  },

  footerBrand: {
    maxWidth: '300px',
  },

  footerLogo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#00ffff',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontFamily: "'Archivo Black', sans-serif",
  },

  footerTagline: {
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: '1.6',
  },

  footerLinks: {
    display: 'contents',
  },

  footerColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },

  footerHeading: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: 'white',
  },

  footerLink: {
    color: 'rgba(255, 255, 255, 0.6)',
    textDecoration: 'none',
    transition: 'color 0.3s',
    fontSize: '0.95rem',
  },

  footerBottom: {
    maxWidth: '1400px',
    margin: '0 auto',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: '0.9rem',
  },
};

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
