import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import logoDark from '../assets/logo-dark.png';
import { galleryItems } from '../galleryData';

gsap.registerPlugin(ScrollTrigger);

export default function StickyGridScroll() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const description = root.querySelector('.sticky-brand-description');

    if (reduceMotion) {
      gsap.set(description, { opacity: 1, pointerEvents: 'all' });
      gsap.set(root, { visibility: 'visible' });
      return undefined;
    }

    let lenis;
    let observer;
    let cancelled = false;
    let tickerCallback;

    const ctx = gsap.context(() => {
      const block = root;
      const wrapper = root.querySelector('.sticky-grid-wrapper');
      const content = root.querySelector('.sticky-brand-content');
      const title = root.querySelector('.sticky-brand-title');
      const grid = root.querySelector('.sticky-gallery-grid');
      const items = [...root.querySelectorAll('.sticky-gallery-item')];
      if (!block || !wrapper || !content || !title || !grid || !items.length) return;

      // Initial state: description waits below the centered heading.
      gsap.set(description, { opacity: 0, pointerEvents: 'none' });
      const titleOffsetY = ((content.offsetHeight - title.offsetHeight) / 2 / content.offsetHeight) * 100;
      gsap.set(title, { yPercent: titleOffsetY });

      const columns = Array.from({ length: 3 }, () => []);
      items.forEach((item, index) => columns[index % 3].push(item));

      // 1. The sticky stage rises with a parallax as the next block enters.
      gsap.from(wrapper, {
        yPercent: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: block,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });

      // 2. The heading fades in while the block is approaching the viewport.
      gsap.fromTo(
        title,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: block,
            start: 'top 57%',
            end: 'top 25%',
            scrub: true,
          },
        },
      );

      const gridRevealTimeline = () => {
        const timeline = gsap.timeline();
        const wh = window.innerHeight;
        const dy = wh - (wh - grid.offsetHeight) / 2;

        columns.forEach((column, columnIndex) => {
          const fromTop = columnIndex % 2 === 0;
          timeline.from(
            column,
            {
              y: dy * (fromTop ? -1 : 1),
              stagger: { each: 0.06, from: fromTop ? 'end' : 'start' },
              ease: 'power1.inOut',
            },
            'grid-reveal',
          );
        });
        return timeline;
      };

      const gridZoomTimeline = () => {
        const timeline = gsap.timeline({ defaults: { duration: 1, ease: 'power3.inOut' } });
        timeline.to(grid, { scale: 2.05 });
        timeline.to(columns[0], { xPercent: -40 }, '<');
        timeline.to(columns[2], { xPercent: 40 }, '<');
        timeline.to(
          columns[1],
          {
            yPercent: (index) => (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
            duration: 0.5,
            ease: 'power1.inOut',
          },
          '-=0.5',
        );
        return timeline;
      };

      const toggleContent = (isVisible = true) => {
        gsap.timeline({ defaults: { overwrite: true } })
          .to(title, {
            yPercent: isVisible ? 0 : titleOffsetY,
            duration: 0.7,
            ease: 'power2.inOut',
          })
          .to(
            description,
            {
              opacity: isVisible ? 1 : 0,
              duration: 0.4,
              ease: `power1.${isVisible ? 'inOut' : 'out'}`,
              pointerEvents: isVisible ? 'all' : 'none',
            },
            isVisible ? '-=90%' : '<',
          );
      };

      // 3. Grid reveal → zoom + lateral spread → copy reveals beneath the title.
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: 'top 25%',
          end: 'bottom bottom',
          scrub: true,
        },
      });
      timeline
        .add(gridRevealTimeline())
        .add(gridZoomTimeline(), '-=0.6')
        .add(() => toggleContent(timeline.scrollTrigger.direction === 1), '-=0.32');

      gsap.set(root, { visibility: 'visible' });
    }, root);

    lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1.1,
      anchors: { offset: -86 },
    });
    lenis.on('scroll', ScrollTrigger.update);
    const syncLenisState = () => {
      const shouldPause = document.body.classList.contains('menu-open') || Boolean(document.querySelector('.modal-overlay, .final-viewer-overlay'));
      if (shouldPause) lenis.stop();
      else lenis.start();
    };
    observer = new MutationObserver(syncLenisState);
    observer.observe(document.body, { attributes: true, childList: true, subtree: true, attributeFilter: ['class'] });
    syncLenisState();
    tickerCallback = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const images = [...root.querySelectorAll('img')];
    Promise.allSettled(
      images.map((image) => (image.decode ? image.decode() : Promise.resolve())),
    ).then(() => {
      if (cancelled) return;
      ScrollTrigger.refresh();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelled = true;
      window.removeEventListener('load', onLoad);
      observer?.disconnect();
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section className="sticky-grid-block" id="brand-story" ref={rootRef} aria-labelledby="sticky-brand-title">
      <div className="sticky-grid-wrapper">
        <div className="sticky-brand-content">
          <h2 className="sticky-brand-title" id="sticky-brand-title">
            <img className="sticky-brand-logo" src={logoDark} alt="素写坊 SUXIEFANG" />
            <span className="sticky-title-main">素写坊品牌包装升级项目</span>
            <span className="sticky-title-sub">纯净护肤的记录者</span>
          </h2>
          <p className="sticky-brand-description">
            一次从品牌语言到产品触点的包装升级：以芳疗为笔，以植物为墨，将大马士革玫瑰与印度檀香写进水油同补的日常仪式，记录肌肤本来的丰盈与光泽。
          </p>
        </div>

        <div className="sticky-gallery" aria-label="大马士革玫瑰与印度檀香植物图集">
          <ul className="sticky-gallery-grid">
            {galleryItems.map((item, index) => (
              <li className={`sticky-gallery-item sticky-gallery-item--${item.theme}`} key={`${item.src}-${index}`}>
                <figure>
                  <img
                    className="sticky-gallery-image"
                    src={item.src}
                    alt={`${item.cn}｜${item.note}`}
                    loading="eager"
                    decoding="async"
                  />
                  <figcaption className="sticky-gallery-caption">
                    <span>{item.cn}</span>
                    <small>{item.en} · {item.note}</small>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
