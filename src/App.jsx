import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Droplet,
  Droplets,
  Info,
  Leaf,
  Mail,
  Maximize2,
  Menu,
  Minus,
  MoveRight,
  Plus,
  ShoppingBag,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import heroCover from './assets/hero-cover-rose.webp';
import aboutHydrosol from './assets/about/01-hydrosol.webp';
import aboutSerumOil from './assets/about/02-serum-oil.webp';
import aboutHyaluronic from './assets/about/03-hyaluronic.webp';
import aboutCream from './assets/about/04-cream.webp';
import logoDark from './assets/logo-dark.png';
import logoLight from './assets/logo-light.png';
import lqxPack from './assets/competitors/lqx.webp';
import afuPack from './assets/competitors/afu.webp';
import zhubenPack from './assets/competitors/zhuben.webp';
import dongbianPack from './assets/competitors/dongbian.webp';
import jurliquePack from './assets/competitors/jurlique.webp';
import darphinPack from './assets/competitors/darphin.webp';
import initialDesignImg from './assets/strategy/initial-design.webp';
import finalDesignImg from './assets/strategy/final-design.webp';
import finalDesignCover from './assets/strategy/final-design-cover.webp';
import taobaoOilDuoImage from './assets/matcher/taobao-oil-duo.webp';
import taobaoRoseImage from './assets/matcher/taobao-rose.webp';
import amazingGraceTrack from './assets/music/amazing-grace.mp3';
import StickyGridScroll from './components/StickyGridScroll';
import {
  BrandMark,
  Butterfly,
  CircularLabel,
  LeafBranch,
  ProductBottle,
  SecondaryIllustration,
  StageBotanicals,
} from './components/Art';
import {
  SHOP_LINKS,
  concernOptions,
  faqs,
  matchMap,
  matchMatrix,
  products,
  ritualSteps,
  secondaryProducts,
  skinOptions,
} from './data';
import {
  analysisRows,
  fourPillars,
  researchInsights,
  researchMetrics,
  researchRows,
  strategyStages,
} from './strategyData';

const navItems = [
  { no: '01', label: '品牌理念', href: '#about' },
  { no: '02', label: '包装升级前期战略', href: '#products' },
  { no: '03', label: '素写坊四重奏', href: '#ritual' },
  { no: '04', label: '肤质选品', href: '#matcher' },
  { no: '05', label: '常见问题', href: '#faq' },
  { no: '06', label: '购买导流', href: '#shop' },
];

const aboutSlides = [
  { src: aboutHydrosol, kicker: 'SUXIEFANG · HYDROSOL', title: '01 纯露', note: '芳香纯露 · 水润打底', position: 'center center' },
  { src: aboutSerumOil, kicker: 'SUXIEFANG · SERUM OIL', title: '02 精华油', note: '植物精华油 · 水油同补', position: 'center center' },
  { src: aboutHyaluronic, kicker: 'SUXIEFANG · HYALURONIC', title: '03 玻尿酸', note: '玻尿酸 · 充盈保湿', position: 'center center' },
  { src: aboutCream, kicker: 'SUXIEFANG · CREAM', title: '04 面霜', note: '润养面霜 · 锁水修护', position: 'center center' },
];

const competitorPackImages = {
  '林清轩': lqxPack,
  '阿芙 AFU': afuPack,
  '逐本': zhubenPack,
  '东边野兽': dongbianPack,
  '茱莉蔻 Jurlique': jurliquePack,
  '朵梵 Darphin': darphinPack,
};

const taobaoProductImages = {
  frankincense: taobaoOilDuoImage,
  rose: taobaoRoseImage,
  roller: taobaoOilDuoImage,
};

const taobaoProductTitles = {
  frankincense: 'suxiefang 面部油浴组合 · 乳香精油 / 眼部精华油',
  rose: 'suxiefang 玫瑰时光精华油 2.0',
  roller: 'suxiefang 面部油浴组合 · 眼部精华油',
};

function Reveal({ children, className = '', delay = 0, as = 'div', ...rest }) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.82, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

function Eyebrow({ no, children, light = false }) {
  return (
    <div className={`eyebrow ${light ? 'is-light' : ''}`}>
      <span className="eyebrow-no">{no}</span>
      <span className="eyebrow-line" />
      <span>{children}</span>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.36;
      let current = '';
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = id;
          break;
        }
      }
      setActiveSection((previous) => (previous === current ? previous : current));
    };
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="brand-link" href="#top" aria-label="素写坊 SUXIEFANG 首页">
          <BrandMark switchable />
        </a>
        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'is-active' : ''}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="nav-item-no">{item.no}</span>{item.label}
              </a>
            );
          })}
        </nav>
        <div className="nav-actions">
          <a className="nav-shop" href={SHOP_LINKS.tmall} target="_blank" rel="noreferrer">
            进入店铺 <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="移动端导航">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? 'is-active' : ''}
                  aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.no}</span>
                  {item.label}
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </nav>
            <div className="mobile-menu-footer">
              <p>纯净护肤的记录者</p>
              <a className="btn btn-light" href={SHOP_LINKS.tmall} target="_blank" rel="noreferrer">
                进入天猫旗舰店 <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 58, damping: 18, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 58, damping: 18, mass: 0.65 });
  const imageX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const contentX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const contentY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);
  const followX = useMotionValue(-220);
  const followY = useMotionValue(-180);
  const butterflyX = useSpring(followX, { stiffness: 105, damping: 17, mass: 0.55 });
  const butterflyY = useSpring(followY, { stiffness: 105, damping: 17, mass: 0.55 });
  const butterflyVelocity = useVelocity(butterflyX);
  const butterflyRotate = useTransform(butterflyVelocity, [-900, 0, 900], [-18, 3, 18]);
  const [butterflyVisible, setButterflyVisible] = useState(false);

  const handlePointerMove = (event) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    pointerX.set(Math.max(-0.5, Math.min(0.5, localX / rect.width - 0.5)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, localY / rect.height - 0.5)));
    if (!reduceMotion) {
      followX.set(localX - 35);
      followY.set(localY - 31);
      setButterflyVisible(true);
    }
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
    setButterflyVisible(false);
  };

  const entrance = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 } };

  return (
    <section
      ref={heroRef}
      className="hero hero--cover"
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-cover-bg" aria-hidden="true">
        <motion.div className="hero-cover-image" style={{ x: imageX, y: imageY }}>
          <img src={heroCover} alt="" />
        </motion.div>
        <motion.div className="hero-cursor-light hero-cursor-light--cover" style={{ x: butterflyX, y: butterflyY }} />
        <div className="hero-cover-grade" />
        <div className="hero-video-grain" />
      </div>

      <motion.div
        className="hero-minimal-content container"
        style={reduceMotion ? undefined : { x: contentX, y: contentY }}
      >
        <motion.img
          className="hero-minimal-logo"
          src={logoLight}
          alt="素写坊 SUXIEFANG"
          {...entrance}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.h1
          className="hero-minimal-title"
          {...entrance}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          素写坊
        </motion.h1>
      </motion.div>

      <a className="hero-minimal-scroll" href="#brand-story" aria-label="向下滚动进入品牌故事">
        <span />
        <i />
      </a>

      <motion.div
        className="butterfly-follower"
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: butterflyX, y: butterflyY, rotate: butterflyRotate }}
        animate={{ opacity: butterflyVisible ? 1 : 0, scale: butterflyVisible ? 1 : 0.78 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="butterfly-aura" />
        <Butterfly />
      </motion.div>
    </section>
  );
}

function Marquee() {
  const words = ['植物精华', '科学工艺', '纯净配方', '芳疗仪式', '水油平衡', '以油养肤'];
  const content = (
    <>
      {words.map((word) => (
        <span key={word}><em>{word}</em><i>✦</i></span>
      ))}
    </>
  );
  return (
    <div className="marquee" aria-label="品牌关键词：植物精华、科学工艺、纯净配方、芳疗仪式、水油平衡、以油养肤">
      <div className="marquee-track">
        <div className="marquee-group">{content}</div>
        <div className="marquee-group" aria-hidden="true">{content}</div>
      </div>
    </div>
  );
}

function About() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [imageActive, setImageActive] = useState(false);
  const slide = aboutSlides[slideIndex];
  const nextSlide = () => setSlideIndex((index) => (index + 1) % aboutSlides.length);
  const nextSlideLabel = aboutSlides[(slideIndex + 1) % aboutSlides.length].title;

  return (
    <section className="about about--upgrade section" id="about">
      <div className="about-cover-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
      <div className="container">
        <Reveal className="section-heading about-heading">
          <Eyebrow no="01">
            <span className="about-eyebrow-en">BRAND PHILOSOPHY &amp; IDENTITY</span>
            <i className="about-eyebrow-divider" aria-hidden="true" />
            <span className="about-eyebrow-cn">品牌理念</span>
          </Eyebrow>
          <div className="heading-split about-heading-split">
            <h2>一字一义，<br /><em>写给肌肤的纯净注脚。</em></h2>
          </div>
        </Reveal>

        <div className="about-grid about-grid--upgrade">
          <Reveal className="about-story" delay={0.08}>
            <p className="about-lead">
              护肤不是对抗，<br />而是重新建立联系。
            </p>
            <p className="about-moved-copy">
              「素」是回到本质，「写」是交给时间。我们把植物的疗愈力、配方的科学分寸，以及每天几分钟的芳疗仪式，写进同一本肌肤手记。
            </p>
            <div className="about-body-copy">
              <p>
                素写坊从芳香植物出发，以「水油同补」为配方逻辑：让水相补充润泽，让油相锁住水分，再以天然香气安放情绪。
              </p>
              <p>
                我们相信，真正可持续的改变并不喧哗。它藏在每一次掌心回温、每一次由下向上的轻按，以及日复一日被认真对待的肌肤里。
              </p>
            </div>
            <div className="about-sign about-sign--logo">
              <img className="about-bottom-logo" src={logoDark} alt="素写坊 SUXIEFANG" />
            </div>
          </Reveal>

          <Reveal className="about-gallery-card" delay={0.14}>
            <div
              className={`about-gallery-frame ${imageActive ? 'is-active' : ''}`}
              onPointerEnter={() => setImageActive(true)}
              onPointerLeave={() => setImageActive(false)}
              onPointerDown={() => setImageActive(true)}
              onPointerUp={() => setImageActive(false)}
              onPointerCancel={() => setImageActive(false)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={slideIndex}
                  className="about-gallery-image"
                  src={slide.src}
                  alt={`${slide.title}｜${slide.note}`}
                  style={{ objectPosition: slide.position }}
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: imageActive ? 1.045 : 1, y: imageActive ? -4 : 0 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <div className="about-gallery-topline">
                <span>{String(slideIndex + 1).padStart(2, '0')} / {String(aboutSlides.length).padStart(2, '0')}</span>
                <span>{slide.kicker}</span>
              </div>
              <div className="about-gallery-caption" aria-live="polite">
                <strong>{slide.title}</strong>
                <small>{slide.note}</small>
              </div>
              <button
                type="button"
                className="about-gallery-next"
                onClick={nextSlide}
                aria-label={`切换到下一张图片：${nextSlideLabel}`}
              >
                <ArrowUpRight size={22} strokeWidth={1.7} />
              </button>
            </div>
          </Reveal>
        </div>


      </div>
    </section>
  );
}



function ProductCard({ product, onOpen }) {
  return (
    <motion.article
      layout
      className={`product-card product-card--${product.id}`}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product-stage">
        <div className="stage-ring" aria-hidden="true" />
        <StageBotanicals variant={product.id} />
        <span className="product-badge">{product.badge}</span>
        <span className="product-volume">{product.volume}</span>
        <div className="product-bottle-wrap">
          <ProductBottle variant={product.id} />
        </div>
        <button type="button" className="product-quick" onClick={() => onOpen(product.id)} aria-label={`查看${product.name}详情`}>
          <Plus size={19} />
        </button>
      </div>
      <div className="product-content">
        <div className="product-category"><span>{product.categoryLabel}</span><i />{product.en}</div>
        <h3>{product.name}</h3>
        <p className="product-tagline">{product.tagline}</p>
        <dl className="product-specs">
          <div><dt>核心功效</dt><dd>{product.benefits}</dd></div>
          <div><dt>质地香型</dt><dd>{product.texture}</dd></div>
          <div><dt>适用肤质</dt><dd>{product.skin}</dd></div>
        </dl>
        <div className="product-card-footer">
          <button type="button" className="text-link text-link--dark" onClick={() => onOpen(product.id)}>
            查看产品手记 <ArrowUpRight size={16} />
          </button>
          <span>SLOW CARE · {product.volume}</span>
        </div>
      </div>
    </motion.article>
  );
}

function Products() {
  const [stageId, setStageId] = useState('all');
  const [finalViewerOpen, setFinalViewerOpen] = useState(false);
  const stage = strategyStages.find((item) => item.id === stageId) || strategyStages[0];

  useEffect(() => {
    if (!finalViewerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setFinalViewerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finalViewerOpen]);

  return (
    <section className="products strategy-section section" id="products">
      <div className="strategy-section-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
      <div className="container">
        <Reveal className="section-heading products-heading strategy-heading">
          <Eyebrow no="02">
            <span className="about-eyebrow-en">PACKAGING UPGRADE STRATEGY</span>
            <i className="about-eyebrow-divider" aria-hidden="true" />
            <span className="about-eyebrow-cn">包装升级前期战略</span>
          </Eyebrow>

          <div className="filter-tabs filter-tabs--centered strategy-tabs" role="group" aria-label="包装升级四阶段">
            {strategyStages.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={stageId === item.id}
                className={stageId === item.id ? 'is-active' : ''}
                onClick={() => setStageId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              className="heading-split products-heading-split strategy-heading-split"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2>{stage.titleTop}<br /><em>{stage.titleAccent}</em></h2>
              <p>{stage.description}</p>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            className={`strategy-stage strategy-stage--${stage.type}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {stage.type === 'research' && (
              <div className="research-stage">
                <div className="research-metrics">
                  {researchMetrics.map((metric) => (
                    <div className="research-metric" key={metric.label}>
                      <div><span>{metric.label}</span><small>{metric.note}</small></div>
                    </div>
                  ))}
                </div>

                <div className="strategy-table-shell">
                  <div className="strategy-table-topline">
                    <div>
                      <span>COMPETITOR LANDSCAPE</span>
                      <strong>素写坊 × 竞品包装策略对比表</strong>
                    </div>
                    <span className="table-scroll-hint">左右滑动查看完整表格 <MoveRight size={15} /></span>
                  </div>
                  <div className="strategy-table-scroll" tabIndex={0}>
                    <table className="strategy-table research-table">
                      <thead>
                        <tr>
                          <th>品牌 / 样本</th>
                          <th>包装示意</th>
                          <th>核心定位</th>
                          <th>包装视觉特征</th>
                          <th>包装方式 / 沟通重点</th>
                          <th>产品线表达</th>
                          <th>调研机会点</th>
                        </tr>
                      </thead>
                      <tbody>
                        {researchRows.map((row) => (
                          <tr key={row.brand} className={row.self ? 'is-self' : ''}>
                            <td><strong>{row.brand}</strong></td>
                            <td>
                              {row.self ? (
                                <div className="research-pack-photos" aria-label="素写坊四款产品包装示意">
                                  <img src={aboutHydrosol} alt="纯露包装" />
                                  <img src={aboutSerumOil} alt="精华油包装" />
                                  <img src={aboutHyaluronic} alt="玻尿酸包装" />
                                  <img src={aboutCream} alt="面霜包装" />
                                </div>
                              ) : (
                                <img
                                  className="research-pack-photo"
                                  src={competitorPackImages[row.brand]}
                                  alt={`${row.brand}代表产品包装参考图`}
                                  loading="lazy"
                                  decoding="async"
                                />
                              )}
                            </td>
                            <td>{row.positioning}</td>
                            <td>{row.visual}</td>
                            <td>{row.method}</td>
                            <td>{row.line}</td>
                            <td>{row.insight}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="strategy-table-footnote">调研样本与数据为项目策略演示内容，用于呈现包装升级的思考过程与分析框架。</div>
                </div>

                <div className="research-insights">
                  {researchInsights.map((item) => (
                    <div className="research-insight" key={item.no}>
                      <span>{item.no}</span>
                      <div><strong>{item.title}</strong><p>{item.text}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stage.type === 'analysis' && (
              <div className="analysis-stage">
                <div className="analysis-summary">
                  <div>
                    <span>RESEARCH → STRATEGY</span>
                    <h3>最终调研数据总结与策略想法</h3>
                  </div>
                  <p>把分散的调研信息归纳为可以指导包装设计的关键结论：为谁设计、用什么方法、解决什么问题，以及下一步如何落地。</p>
                </div>

                <div className="strategy-table-shell">
                  <div className="strategy-table-topline">
                    <div>
                      <span>INSIGHT SUMMARY</span>
                      <strong>调研结论 → 策略动作</strong>
                    </div>
                    <span className="table-scroll-hint">左右滑动查看完整表格 <MoveRight size={15} /></span>
                  </div>
                  <div className="strategy-table-scroll" tabIndex={0}>
                    <table className="strategy-table analysis-table">
                      <thead>
                        <tr>
                          <th>分析维度</th>
                          <th>调研发现</th>
                          <th>策略结论</th>
                          <th>落地动作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analysisRows.map((row) => (
                          <tr key={row.dimension}>
                            <td><strong>{row.dimension}</strong></td>
                            <td>{row.finding}</td>
                            <td><span className="strategy-emphasis">{row.conclusion}</span></td>
                            <td>{row.action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="strategy-table-footnote">以 35+ 熟龄肌为核心人群，以「华与华方法论：超级符号 × 文化母体」为策略模型，逐步推进统一包装视觉。</div>
                </div>

                <div className="four-pillars">
                  <div className="four-pillars-head">
                    <span>INDUSTRY BENCHMARK QUARTET</span>
                    <h3>建立行业标杆四重奏</h3>
                  </div>
                  <div className="four-pillars-grid">
                    {fourPillars.map((pillar) => (
                      <div className="four-pillar" key={pillar.no}>
                        <span>{pillar.no}</span>
                        <h4>{pillar.title}</h4>
                        <p>{pillar.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {stage.type === 'initial' && (
              <div className="design-stage">
                <div className="design-stage-summary">
                  <div>
                    <span>STEP 03 · INITIAL DESIGN</span>
                    <h3>超级符号 + 统一视觉设计</h3>
                    <p>先建立统一的超级符号与视觉秩序，再把不同类型的纯露、精华油、玻尿酸与面霜全部纳入同一套包装系统。</p>
                  </div>
                  <div className="design-chips">
                    {['超级符号统一', '统一视觉设计', '不同产品类型统一', '系列化表达'].map((chip) => <span key={chip}>{chip}</span>)}
                  </div>
                </div>
                <div className="design-direct-image-card">
                  <img src={initialDesignImg} alt="素写坊包装升级初步设计：超级符号与统一视觉设计" loading="lazy" decoding="async" />
                </div>
              </div>
            )}

            {stage.type === 'final' && (
              <div className="design-stage">
                <div className="design-stage-summary">
                  <div>
                    <span>STEP 04 · FINAL DESIGN</span>
                    <h3>最终设计 · 包装升级落地展示</h3>
                    <p>以最终定稿的包装视觉为母版，让超级符号、统一版式与四类产品完整落地，形成可被识别、可被复用的品牌资产。</p>
                  </div>
                  <div className="design-chips">
                    {['最终定稿', '全系列落地', '统一包装资产'].map((chip) => <span key={chip}>{chip}</span>)}
                  </div>
                </div>
                <div className="final-design-showcase">
                  <div className="final-design-showcase-head">
                    <div>
                      <span>FINAL DESIGN SHOWCASE</span>
                      <strong>最终设计展示</strong>
                    </div>
                    <button
                      type="button"
                      className="final-design-view-button"
                      onClick={() => setFinalViewerOpen(true)}
                    >
                      点击查看 <Maximize2 size={15} />
                    </button>
                  </div>
                  <div className="final-design-cover">
                    <img src={finalDesignCover} alt="素写坊包装升级最终设计展示封面" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {finalViewerOpen && (
            <motion.div
              className="final-viewer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onMouseDown={() => setFinalViewerOpen(false)}
            >
              <button
                type="button"
                className="final-viewer-close"
                onClick={() => setFinalViewerOpen(false)}
                onMouseDown={(event) => event.stopPropagation()}
                aria-label="关闭最终设计展示"
                autoFocus
              >
                <X size={18} />
              </button>
              <motion.div
                className="final-viewer"
                role="dialog"
                aria-modal="true"
                aria-label="最终设计完整定稿"
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                onMouseDown={(event) => event.stopPropagation()}
              >
                <div className="final-viewer-scroll" tabIndex={0} data-lenis-prevent>
                  <img src={finalDesignImg} alt="素写坊包装升级最终设计完整定稿长图" loading="lazy" decoding="async" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function StepIcon({ name, size = 44 }) {
  if (name === 'hydrosol') return <Droplets size={size} strokeWidth={1.15} />;
  if (name === 'oil') return <Droplet size={size} strokeWidth={1.15} />;
  if (name === 'hyaluronic') return <Sparkles size={size} strokeWidth={1.15} />;
  if (name === 'cream') return <Leaf size={size} strokeWidth={1.15} />;
  return <Sparkles size={size} strokeWidth={1.15} />;
}

const quartetNodePositions = [
  { x: 280, y: 108, en: 'HYDROSOL' },
  { x: 452, y: 280, en: 'SERUM OIL' },
  { x: 280, y: 452, en: 'HYALURONIC' },
  { x: 108, y: 280, en: 'CREAM' },
];

function polarPoint(cx, cy, radius, angle) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
}

function arcPath(cx, cy, radius, startAngle, endAngle) {
  const [sx, sy] = polarPoint(cx, cy, radius, startAngle);
  const [ex, ey] = polarPoint(cx, cy, radius, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

function QuartetCompass({ active, onSelect }) {
  return (
    <svg
      className="quartet-compass"
      viewBox="0 0 560 560"
      fill="none"
      role="group"
      aria-label={`素写坊四重奏转盘，当前第 ${active + 1} 步：${ritualSteps[active].key}`}
    >
      <defs>
        <radialGradient id="quartet-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(280 280) rotate(90) scale(280)">
          <stop stopColor="#D5AD66" stopOpacity=".34" />
          <stop offset=".7" stopColor="#D5AD66" stopOpacity=".09" />
          <stop offset="1" stopColor="#D5AD66" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="quartet-disc" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(212 186) rotate(52) scale(410)">
          <stop stopColor="#FFFDF8" />
          <stop offset=".4" stopColor="#F6EFDF" />
          <stop offset=".76" stopColor="#E9DEC8" />
          <stop offset="1" stopColor="#D5C7A7" />
        </radialGradient>
        <radialGradient id="quartet-well" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(250 236) rotate(52) scale(170)">
          <stop stopColor="#FFFDF8" stopOpacity=".99" />
          <stop offset=".58" stopColor="#F2E9D8" stopOpacity=".97" />
          <stop offset="1" stopColor="#DED1B7" stopOpacity=".92" />
        </radialGradient>
        <linearGradient id="quartet-metal" x1="90" y1="78" x2="474" y2="486" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E2C58E" />
          <stop offset=".32" stopColor="#C49354" />
          <stop offset=".64" stopColor="#9C592D" />
          <stop offset="1" stopColor="#6F816C" />
        </linearGradient>
        <filter id="quartet-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#102F27" floodOpacity=".16" />
        </filter>
        <linearGradient id="quartet-leaf-fill" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#C6C7A8" />
          <stop offset=".48" stopColor="#80957B" />
          <stop offset="1" stopColor="#3F6352" />
        </linearGradient>
        <filter id="quartet-leaf-shadow" x="-45%" y="-35%" width="190%" height="190%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.2" floodColor="#173D34" floodOpacity=".24" />
        </filter>
      </defs>

      <circle cx="280" cy="280" r="254" fill="url(#quartet-halo)" />
      <circle cx="280" cy="280" r="238" fill="url(#quartet-disc)" filter="url(#quartet-shadow)" stroke="rgba(255,255,255,.82)" strokeWidth="1.5" />
      <circle cx="280" cy="280" r="229" stroke="rgba(23,61,52,.2)" />
      <circle cx="280" cy="280" r="223" stroke="url(#quartet-metal)" strokeWidth="1.4" opacity=".72" />

      <g aria-hidden="true">
        {Array.from({ length: 72 }).map((_, index) => (
          <line
            key={index}
            x1="280"
            y1="52"
            x2="280"
            y2={index % 6 === 0 ? 65 : 59}
            stroke={index % 6 === 0 ? '#8B6A3F' : '#173D34'}
            strokeWidth={index % 6 === 0 ? 1.1 : 0.7}
            opacity={index % 6 === 0 ? 0.46 : 0.25}
            transform={`rotate(${index * 5} 280 280)`}
          />
        ))}
      </g>

      <circle cx="280" cy="280" r="201" stroke="rgba(23,61,52,.1)" />
      <circle cx="280" cy="280" r="138" stroke="rgba(23,61,52,.16)" />
      <circle cx="280" cy="280" r="131" stroke="url(#quartet-metal)" strokeWidth="1" strokeDasharray="2.5 6" opacity=".62" />

      {[0, 1, 2, 3].map((index) => (
        <path
          key={index}
          d={arcPath(280, 280, 196, index * 90 + 18, index * 90 + 72)}
          stroke={index === active ? 'url(#quartet-metal)' : 'rgba(23,61,52,.13)'}
          strokeWidth={index === active ? 3 : 1.15}
          strokeLinecap="round"
          opacity={index === active ? 1 : 0.9}
        />
      ))}

      <g transform="translate(361 204) rotate(44) scale(.82)" aria-hidden="true">
        <g className="quartet-leaf" filter="url(#quartet-leaf-shadow)">
          <path
            d="M0 9 C -30 -21, -35 -62, 0 -99 C 35 -62, 30 -21, 0 9 Z"
            fill="url(#quartet-leaf-fill)"
            stroke="rgba(23,61,52,.5)"
            strokeWidth="1.05"
          />
          <path d="M0 10 C 0 -9, 0 -56, 0 -89" stroke="rgba(247,241,226,.72)" strokeWidth="1.15" strokeLinecap="round" />
          <path
            d="M0 -22 C -7 -27, -14 -34, -20 -43 M0 -39 C -7 -44, -13 -51, -18 -59 M0 -56 C -5 -61, -10 -67, -13 -73 M0 -24 C 7 -29, 14 -36, 20 -45 M0 -41 C 7 -46, 13 -53, 18 -61 M0 -58 C 5 -63, 10 -69, 13 -75"
            stroke="rgba(247,241,226,.6)"
            strokeWidth=".82"
            strokeLinecap="round"
          />
        </g>
      </g>

      <circle cx="280" cy="280" r="114" fill="url(#quartet-well)" stroke="rgba(23,61,52,.15)" />
      <circle cx="280" cy="280" r="107" stroke="url(#quartet-metal)" strokeWidth="1.2" opacity=".58" />

      <g className="quartet-pointer" aria-hidden="true">
        <path d="M280 31L286 42L280 53L274 42Z" fill="url(#quartet-metal)" stroke="#8B6A3F" strokeWidth=".6" />
        <path d="M280 53V80" stroke="url(#quartet-metal)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="280" cy="80" r="2.2" fill="#9C592D" />
      </g>

      {ritualSteps.map((item, index) => {
        const isActive = index === active;
        const node = quartetNodePositions[index];
        return (
          <g
            key={item.id}
            className={`quartet-node ${isActive ? 'is-active' : ''}`}
            transform={`translate(${node.x} ${node.y})`}
            role="button"
            tabIndex={0}
            aria-label={`第 ${index + 1} 步：${item.title.split(' · ')[0]}，${node.en}`}
            aria-pressed={isActive}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect(index);
              }
            }}
          >
            {isActive && <circle className="quartet-node-pulse" r="35" stroke="url(#quartet-metal)" strokeWidth="1.2" fill="none" />}
            <circle
              className="quartet-node-disc"
              r="28.5"
              fill={isActive ? '#173D34' : '#FBF7EE'}
              stroke={isActive ? 'url(#quartet-metal)' : 'rgba(23,61,52,.24)'}
              strokeWidth={isActive ? 2 : 1.2}
            />
            <text
              y="7.5"
              textAnchor="middle"
              fill={isActive ? '#F8F1E2' : '#173D34'}
              fontSize="21"
              fontWeight="600"
              pointerEvents="none"
              style={{ fontFamily: "'Songti SC','STSong',serif" }}
            >
              {item.key}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Quartet() {
  const [activeStep, setActiveStep] = useState(0);
  const [breathing, setBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState('准备开始');
  const step = ritualSteps[activeStep];

  useEffect(() => {
    if (!breathing) {
      setBreathPhase('准备开始');
      return undefined;
    }
    const startedAt = Date.now();
    const updatePhase = () => {
      const elapsed = ((Date.now() - startedAt) / 1000) % 14;
      if (elapsed < 4) setBreathPhase('吸气 · 4 秒');
      else if (elapsed < 8) setBreathPhase('停留 · 4 秒');
      else setBreathPhase('呼气 · 6 秒');
    };
    updatePhase();
    const timer = window.setInterval(updatePhase, 180);
    return () => window.clearInterval(timer);
  }, [breathing]);

  return (
    <section className="ritual quartet section" id="ritual">
      <div className="quartet-cover-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
      <div className="container">
        <Reveal className="section-heading quartet-heading">
          <Eyebrow no="03">
            <span className="about-eyebrow-en">SUXIEFANG QUARTET</span>
            <i className="about-eyebrow-divider" aria-hidden="true" />
            <span className="about-eyebrow-cn">素写坊四重奏</span>
          </Eyebrow>
          <div className="heading-split quartet-heading-split">
            <h2>按序以油养肤，<br /><em>素写坊的四重奏。</em></h2>
            <p>纯露是序曲，精华油是主旋律，玻尿酸补上水润回声，面霜为一切轻轻收束。四步依次落拍，一支写给肌肤的水油四重奏。</p>
          </div>
        </Reveal>

        <div className="quartet-layout">
          <Reveal className="quartet-program" delay={0.06}>
            <div className="quartet-program-head">
              <div>
                <span>THE FOUR MOVEMENTS</span>
                <strong>四步乐章 · 水油同养</strong>
              </div>
              <span className="quartet-program-count" aria-hidden="true"><b>0{activeStep + 1}</b><i>/ 04</i></span>
            </div>

            <div className="quartet-steps">
              {ritualSteps.map((item, index) => {
                const isActive = index === activeStep;
                const [movementTitle, movementSubtitle] = item.title.split(' · ');
                return (
                  <div className={`quartet-step ${isActive ? 'is-active' : ''}`} key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-expanded={isActive}
                      aria-controls={`quartet-body-${item.id}`}
                    >
                      <span className="quartet-step-no">{item.no}</span>
                      <span className="quartet-step-key">{item.key}</span>
                      <span className="quartet-step-title"><span>{movementTitle}</span><small>{movementSubtitle}</small></span>
                      <span className="quartet-step-toggle">{isActive ? <Minus size={16} /> : <Plus size={16} />}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`quartet-body-${item.id}`}
                          className="quartet-step-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div>
                            <p className="quartet-step-short">{item.short}</p>
                            <p>{item.body}</p>
                            <span>{item.tip}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className={`quartet-breath ${breathing ? 'is-breathing' : ''}`}>
              <div className="quartet-breath-copy">
                <span>PRELUDE · 30 秒芳疗呼吸</span>
                <h3>{breathing ? breathPhase : '先慢下来，再开始护肤。'}</h3>
                <p>吸气 4 秒 · 停留 4 秒 · 呼气 6 秒</p>
                <button type="button" className="quartet-breath-button" onClick={() => setBreathing((value) => !value)}>
                  {breathing ? '结束呼吸练习' : '开始呼吸练习'} <Wind size={14} />
                </button>
              </div>
              <div className="quartet-breath-orb-wrap" aria-hidden="true">
                <span className="quartet-breath-ring" />
                <span className="quartet-breath-orb" />
                <b>{breathing ? breathPhase.split(' · ')[0] : '呼吸'}</b>
              </div>
            </div>
          </Reveal>

          <Reveal className="quartet-stage" delay={0.12}>
            <div className="quartet-stage-head">
              <div>
                <span>SUXIEFANG QUARTET DIAL</span>
                <strong>四重奏转盘</strong>
              </div>
              <div className="quartet-stage-count" aria-hidden="true"><b>0{activeStep + 1}</b><i>/ 04</i></div>
            </div>

            <div className="quartet-dial-wrap">
              <QuartetCompass active={activeStep} onSelect={setActiveStep} />
              <div className="quartet-center" aria-live="polite">
                <span className="quartet-center-kicker">MOVEMENT 0{activeStep + 1}</span>
                <StepIcon name={step.icon} size={34} />
                <strong>{step.key}</strong>
                <small>{step.title.split(' · ')[0]}</small>
              </div>
            </div>

          </Reveal>
        </div>
      </div>
    </section>
  );
}

function buildRoutine(skin, concern, product) {
  const hydrosol = skin === 'oily' || skin === 'sensitive' ? '茶树纯露' : '玫瑰纯露';
  const oil = concern === 'eye' || product.id !== 'frankincense' ? '玫瑰时光精华油 2.0' : '乳香抗皱精华油';
  const cream = skin === 'dry' || concern === 'lines' || concern === 'firm' ? '兰花面霜' : '玫瑰面霜';
  const items = [
    { no: '01', category: '纯露', name: hydrosol },
    { no: '02', category: '精华油', name: oil },
    { no: '03', category: '玻尿酸', name: '玻尿酸精华' },
    { no: '04', category: '面霜', name: cream },
  ];

  let note = product.ritual;
  if (concern === 'eye') {
    note = cream === '玫瑰面霜'
      ? '眼周局部加用淡纹滚珠精华油，点涂后由内向外单向轻滚；偏干时面霜可换为兰花面霜。'
      : '眼周局部加用淡纹滚珠精华油，点涂后由内向外单向轻滚。';
  } else if (skin === 'oily') {
    note = '精华油从 1 滴开始，T 区用掌心余量轻带即可。';
  } else if (skin === 'sensitive') {
    note = '敏感倾向首次使用建议从 1 滴、局部、隔日开始，先做 2–3 天局部测试。';
  } else if (concern === 'lines' && product.id === 'rose') {
    note = '干纹明显处可局部叠加乳香抗皱精华油，再由面霜封存润泽。';
  }

  if (skin === 'sensitive' && concern === 'eye') {
    note = '眼周局部加用淡纹滚珠精华油；敏感倾向请先做局部测试。';
  }

  return { items, note };
}

function Matcher({ onOpenProduct }) {
  const [skin, setSkin] = useState('mixed');
  const [concern, setConcern] = useState('lines');
  const [productId, score] = matchMap[skin][concern];
  const product = products.find((item) => item.id === productId) || products[0];
  const skinItem = skinOptions.find((item) => item.id === skin) || skinOptions[0];
  const concernItem = concernOptions.find((item) => item.id === concern) || concernOptions[0];
  const routine = buildRoutine(skin, concern, product);

  return (
    <section className="matcher matcher--upgraded section" id="matcher">
      <div className="matcher-cover-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
      <div className="container">
        <Reveal className="section-heading matcher-heading">
          <Eyebrow no="04">
            <span className="about-eyebrow-en">FIND YOUR OIL</span>
            <i className="about-eyebrow-divider" aria-hidden="true" />
            <span className="about-eyebrow-cn">肤质选品</span>
          </Eyebrow>
          <div className="heading-split matcher-heading-split">
            <h2>你的肌肤，<br /><em>适合哪一滴？</em></h2>
            <p>选两个你最确定的答案。我们会从肤质、当下诉求与使用感受出发，为你匹配更适合的精华油与护理方式。</p>
          </div>
        </Reveal>

        <Reveal className="matcher-shell" delay={0.08}>
          <div className="matcher-controls">
            <div className="matcher-step">
              <div className="matcher-step-label"><span>01</span><strong>我的肤质</strong><small>SKIN TYPE</small></div>
              <div className="option-grid">
                {skinOptions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={skin === item.id}
                    className={skin === item.id ? 'is-active' : ''}
                    onClick={() => setSkin(item.id)}
                  >
                    <span className="radio-dot" />
                    <span><strong>{item.label}</strong><small>{item.sub}</small></span>
                  </button>
                ))}
              </div>
            </div>
            <div className="matcher-step">
              <div className="matcher-step-label"><span>02</span><strong>此刻更在意</strong><small>TOP CONCERN</small></div>
              <div className="option-grid">
                {concernOptions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={concern === item.id}
                    className={concern === item.id ? 'is-active' : ''}
                    onClick={() => setConcern(item.id)}
                  >
                    <span className="radio-dot" />
                    <span><strong>{item.label}</strong><small>{item.sub}</small></span>
                  </button>
                ))}
              </div>
            </div>
            <div className="matcher-disclaimer">
              <Info size={15} />
              <p>匹配结果仅作日常护肤搭配参考，不替代专业诊断。敏感肌请先局部测试；如处于炎症或爆痘期，请先咨询专业人士。</p>
            </div>
          </div>

          <div className={`matcher-result matcher-result--${product.id}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${skin}-${concern}`}
                className="result-inner"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="result-copy">
                  <span className="result-kicker">YOUR MATCH · 适合你的那一滴</span>
                  <div className="result-topline">
                    <span>{product.categoryLabel} · {product.en}</span>
                    <div className="match-score"><strong>{score}</strong><span>%<br />匹配度</span></div>
                  </div>
                  <h3>{product.name}</h3>
                  <p className="result-tagline">{product.tagline}</p>

                  <div className="result-routine" aria-label="适宜使用">
                    <div className="result-routine-head">
                      <span>SUITABLE RITUAL</span>
                      <strong>适宜使用</strong>
                    </div>
                    <div className="result-routine-grid">
                      {routine.items.map((item) => (
                        <div className="result-routine-item" key={item.no}>
                          <span>{item.no} · {item.category}</span>
                          <strong>{item.name}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="result-reasons">
                    <div><Check size={15} /><span>适配你的选择：{skinItem.label} · {concernItem.label}</span></div>
                    <div><Check size={15} /><span>{product.matchCopy}</span></div>
                    <div><Check size={15} /><span>{routine.note}</span></div>
                  </div>
                  <div className="result-actions">
                    <button type="button" className="btn btn-light" onClick={() => onOpenProduct(product.id)}>
                      查看产品手记 <ArrowUpRight size={16} />
                    </button>
                    <a className="result-shop-link" href={SHOP_LINKS.taobao} target="_blank" rel="noreferrer">
                      前往选购 <MoveRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal className="match-matrix" delay={0.1}>
          <div className="match-matrix-head">
            <div><span>QUICK GUIDE</span><h3>问题 → 推荐单品对照表</h3></div>
            <p>如果你已经很清楚自己的诉求，也可以从这里快速找到起点。</p>
          </div>
          <div className="matrix-scroll">
            <table>
              <thead>
                <tr><th>肌肤诉求</th><th>首选单品</th><th>搭配建议</th><th>使用时刻</th></tr>
              </thead>
              <tbody>
                {matchMatrix.map((row) => (
                  <tr key={row.concern}>
                    <td>{row.concern}</td>
                    <td>
                      <button type="button" onClick={() => onOpenProduct(row.firstId)} aria-label={`查看${row.first}产品手记`}>
                        {row.first} <ArrowUpRight size={13} />
                      </button>
                    </td>
                    <td>{row.pair}</td>
                    <td><span className="matrix-pill">{row.moment}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [formState, setFormState] = useState({ type: 'idle', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setFormState({ type: 'error', message: '请输入有效的邮箱地址，例如 name@example.com。' });
      return;
    }
    setFormState({ type: 'success', message: '已收到。下一封《素写来信》会寄到你的邮箱。' });
  };

  return (
    <section className="faq faq--cover section" id="faq">
      <div className="faq-cover-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
      <div className="container">
        <Reveal className="section-heading faq-heading">
          <Eyebrow no="05">
            <span className="about-eyebrow-en">BEFORE YOU BEGIN</span>
            <i className="about-eyebrow-divider" aria-hidden="true" />
            <span className="about-eyebrow-cn">常见问题</span>
          </Eyebrow>
          <div className="heading-split faq-heading-split">
            <h2>关于以油养肤，<br /><em>你可能还想知道。</em></h2>
            <p>从用量、肤感、致痘顾虑到使用顺序，我们把关于以油养肤最常被问到的问题整理在这里，帮你更安心地开始第一滴。</p>
          </div>
        </Reveal>

        <div className="faq-layout">
          <div className="faq-main">
            <div className="accordion">
              {faqs.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <Reveal className={`accordion-item ${isOpen ? 'is-open' : ''}`} key={item.q} delay={index * 0.04}>
                    <button type="button" aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                      <span className="accordion-no">0{index + 1}</span>
                      <span className="accordion-q">{item.q}</span>
                      <span className="accordion-icon">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          className="accordion-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p>{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal className="newsletter-card" delay={0.12}>
            <div className="newsletter-art" aria-hidden="true"><LeafBranch /></div>
            <span className="mini-label">SUXIEFANG LETTERS</span>
            <h3>订阅《素写来信》</h3>
            <p>每月一封，关于植物、配方与肌肤的慢记录。新品体验与芳疗活动，优先知晓。</p>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email">你的邮箱</label>
              <div className={`newsletter-field ${formState.type === 'error' ? 'has-error' : ''}`}>
                <Mail size={17} aria-hidden="true" />
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (formState.type !== 'idle') setFormState({ type: 'idle', message: '' });
                  }}
                  aria-describedby="newsletter-message"
                  aria-invalid={formState.type === 'error'}
                />
                <button type="submit" aria-label="订阅素写来信"><ArrowRight size={18} /></button>
              </div>
              <p id="newsletter-message" className={`form-message form-message--${formState.type}`} aria-live="polite">
                {formState.message || '仅用于品牌资讯发送，可随时退订。'}
              </p>
            </form>
            <div className="newsletter-help">
              <div><span><ShoppingBag size={15} /></span><p><strong>订单与售后</strong>请联系旗舰店在线客服</p></div>
              <div><span><Leaf size={15} /></span><p><strong>一对一选品</strong>可私信小红书 @素写坊</p></div>
            </div>
            <div className="newsletter-note">演示表单：正式上线时需接入邮件服务并补充隐私政策。</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  const reduceMotion = useReducedMotion();
  const closingRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 58, damping: 18, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 58, damping: 18, mass: 0.65 });
  const imageX = useTransform(smoothX, [-0.5, 0.5], [13, -13]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const contentX = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const contentY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

  const handlePointerMove = (event) => {
    const rect = closingRef.current?.getBoundingClientRect();
    if (!rect || reduceMotion) return;
    pointerX.set(Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5)));
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const entrance = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.35 } };

  return (
    <section
      ref={closingRef}
      className="closing"
      aria-labelledby="closing-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-cover-bg" aria-hidden="true">
        <motion.div className="hero-cover-image" style={reduceMotion ? undefined : { x: imageX, y: imageY }}>
          <img src={heroCover} alt="" />
        </motion.div>
        <div className="hero-cover-grade" />
        <div className="hero-video-grain" />
      </div>

      <motion.div
        className="closing-content container"
        style={reduceMotion ? undefined : { x: contentX, y: contentY }}
      >
        <motion.img
          className="closing-logo"
          src={logoLight}
          alt="素写坊 SUXIEFANG"
          {...entrance}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.h2
          className="closing-title"
          id="closing-title"
          {...entrance}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          下一瓶，还用素写坊
        </motion.h2>
      </motion.div>
    </section>
  );
}

function Footer() {
  const shopLinks = [
    { label: '天猫', sub: 'TMALL', desc: '品牌旗舰店', href: SHOP_LINKS.tmall },
    { label: '淘宝', sub: 'TAOBAO', desc: '搜索「素写坊」', href: SHOP_LINKS.taobao },
    { label: '小红书', sub: 'RED', desc: '品牌号与店铺', href: SHOP_LINKS.xiaohongshu },
  ];
  return (
    <footer className="site-footer">
      <div className="shop-cta" id="shop">
        <div className="shop-cta-cover-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroCover})` }} />
        <div className="shop-cta-art shop-cta-art--left" aria-hidden="true"><LeafBranch /></div>
        <div className="shop-cta-art shop-cta-art--right" aria-hidden="true"><LeafBranch /></div>
        <div className="container shop-cta-inner">
          <Reveal>
            <Eyebrow no="06">SHOP · 购买导流</Eyebrow>
            <h2>把纯净，写进每天的护肤里。</h2>
            <p>前往官方平台，找到适合你肤质的那一滴。正式上线时，可将以下入口替换为品牌旗舰店专属链接。</p>
          </Reveal>
          <div className="shop-links">
            {shopLinks.map((item, index) => (
              <Reveal key={item.label} delay={0.08 + index * 0.08}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <span className="shop-link-sub">{item.sub}</span>
                  <strong>{item.label}</strong>
                  <small>{item.desc}</small>
                  <span className="shop-link-arrow"><ArrowUpRight size={22} /></span>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="shop-cta-disclaimer">当前按钮跳转至对应平台的「素写坊」搜索结果页，并非品牌官方店铺直链。</p>
        </div>
      </div>

    </footer>
  );
}

function ProductModal({ product, onClose }) {
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = [...modalRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previousActive instanceof HTMLElement) previousActive.focus();
    };
  }, [onClose]);

  return (
    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }} onMouseDown={onClose}>
      <motion.div
        ref={modalRef}
        className={`product-modal product-modal--${product.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button ref={closeButtonRef} type="button" className="modal-close" onClick={onClose} aria-label="关闭产品详情"><X size={21} /></button>
        <div className={`modal-visual modal-visual--taobao modal-visual--${product.id}`}>
          <div className="modal-visual-head"><span>TAOBAO PRODUCT NOTE</span><span>NO. 0{products.findIndex((item) => item.id === product.id) + 1}</span></div>
          <figure className={`modal-taobao-figure modal-taobao-figure--${product.id}`}>
            <img src={taobaoProductImages[product.id]} alt={`${product.name} 淘宝官方商品主图`} loading="lazy" decoding="async" />
          </figure>
          <div className="modal-taobao-caption">
            <span>淘宝官方商品主图</span>
            <small>{taobaoProductTitles[product.id]}</small>
          </div>
        </div>
        <div className="modal-content">
          <div className="modal-topline"><span>{product.categoryLabel}</span><i />{product.en}</div>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="modal-tagline">{product.tagline}</p>
          <p className="modal-desc">{product.desc}</p>
          <dl className="modal-specs">
            <div><dt>核心功效</dt><dd>{product.benefits}</dd></div>
            <div><dt>质地香型</dt><dd>{product.texture}</dd></div>
            <div><dt>适用肤质</dt><dd>{product.skin}</dd></div>
            <div><dt>建议时刻</dt><dd>{product.moment}</dd></div>
          </dl>
          <div className="modal-notes">
            <span>FORMULA NOTES · 配方手记</span>
            <ul>
              {product.formulaNotes.map((note) => <li key={note}><Check size={15} />{note}</li>)}
            </ul>
          </div>
          <div className="modal-ritual">
            <span>RITUAL · 使用仪式</span>
            <p>{product.ritual}</p>
          </div>
          <div className="modal-actions">
            <a className="btn btn-primary" href={SHOP_LINKS.taobao} target="_blank" rel="noreferrer">前往旗舰店选购 <ArrowUpRight size={16} /></a>
            <button type="button" className="text-link text-link--dark" onClick={onClose}>返回继续浏览</button>
          </div>
          <p className="modal-footnote">产品名称、功效与使用建议为概念演示文案，正式上线前请以官方备案及产品包装说明为准。</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BackgroundMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const baseVolume = 0.9;
    let disposed = false;
    let unmuteTimer;
    let checkTimer;

    const activateSound = () => {
      if (disposed) return;
      audio.muted = false;
      audio.volume = baseVolume;
      const promise = audio.play();
      if (promise && typeof promise.catch === 'function') promise.catch(() => {});
    };

    const startMutedAutoplay = async () => {
      audio.muted = true;
      audio.volume = 0;
      try {
        await audio.play();
        if (disposed) return;
        // Muted autoplay is allowed in most browsers; try to unmute automatically.
        unmuteTimer = window.setTimeout(() => {
          if (disposed || audio.paused) return;
          audio.muted = false;
          audio.volume = baseVolume;
          checkTimer = window.setTimeout(() => {
            if (disposed) return;
            if (audio.paused) {
              audio.muted = true;
              audio.volume = 0;
              audio.play().catch(() => {});
            }
          }, 350);
        }, 220);
      } catch {
        // Audible autoplay is blocked until the browser receives an interaction.
      }
    };

    const unlockEvents = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'click', 'wheel'];
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && navigator.userActivation?.hasBeenActive) activateSound();
    };

    unlockEvents.forEach((type) => window.addEventListener(type, activateSound, true));
    document.addEventListener('visibilitychange', onVisibilityChange);
    startMutedAutoplay();

    return () => {
      disposed = true;
      window.clearTimeout(unmuteTimer);
      window.clearTimeout(checkTimer);
      unlockEvents.forEach((type) => window.removeEventListener(type, activateSound, true));
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      className="bgm-audio"
      src={amazingGraceTrack}
      autoPlay
      muted
      loop
      preload="auto"
      playsInline
    />
  );
}

export default function App() {
  const [activeProduct, setActiveProduct] = useState(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openProduct = (id) => {
    setActiveProduct(products.find((item) => item.id === id) || null);
  };

  const closeProduct = useCallback(() => setActiveProduct(null), []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <Header />
      <main id="main-content">
        <Hero />
        <StickyGridScroll />
        <About />
        <Products />
        <Quartet />
        <Matcher onOpenProduct={openProduct} />
        <FAQ />
      </main>
      <Footer />
      <Closing />
      <BackgroundMusic />
      <AnimatePresence>
        {activeProduct && <ProductModal product={activeProduct} onClose={closeProduct} />}
      </AnimatePresence>
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            className="back-top"
            aria-label="回到页面顶部"
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
          >
            <ArrowUp size={19} />
            <span>TOP</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
