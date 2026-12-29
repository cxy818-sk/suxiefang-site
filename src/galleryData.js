import roseField from './assets/gallery/rose-field.webp';
import roseCloseup from './assets/gallery/rose-closeup.webp';
import roseBloom from './assets/gallery/rose-bloom.webp';
import roseGarden from './assets/gallery/rose-garden.webp';
import roseHarvest from './assets/gallery/rose-harvest.webp';
import roseDistillation from './assets/gallery/rose-distillation.webp';
import sandalTree from './assets/gallery/sandal-tree.webp';
import sandalHyderabad from './assets/gallery/sandal-hyderabad.webp';
import sandalGrove from './assets/gallery/sandal-grove.webp';
import sandalLeaves from './assets/gallery/sandal-leaves.webp';
import sandalLeaf from './assets/gallery/sandal-leaf.webp';
import sandalForest from './assets/gallery/sandal-forest.webp';

// Row-major order for a 3-column grid. The sticky-scroll script buckets
// items by index % 3, so column 0 is all rose, column 1 is all sandalwood.
export const galleryItems = [
  { src: roseField, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '保加利亚 · 玫瑰花田' },
  { src: sandalTree, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '卡纳塔克邦 · 檀香树' },
  { src: roseBloom, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '花冠与晨露' },
  { src: roseCloseup, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '花瓣细节' },
  { src: sandalGrove, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '种植林 · 枝叶' },
  { src: roseGarden, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '盛放的花季' },
  { src: roseHarvest, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '采摘与萃取' },
  { src: sandalLeaves, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '枝叶与果实' },
  { src: sandalForest, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '马拉尤尔 · 檀香林' },
  { src: roseDistillation, theme: 'rose', cn: '大马士革玫瑰', en: 'ROSA DAMASCENA', note: '传统纯露蒸馏' },
  { src: sandalHyderabad, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '海得拉巴 · 枝叶' },
  { src: sandalLeaf, theme: 'sandal', cn: '印度檀香', en: 'SANTALUM ALBUM', note: '叶片脉络' },
];
