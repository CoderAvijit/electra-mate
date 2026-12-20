import { AcArt, FridgeArt, TvArt } from './component/Art';

const services = [
  {
    slug: 'ac-maintenance',
    name: 'AC maintenance',
    short: 'AC',
    Art: AcArt,
    intro:
      'Cleaning, servicing and repair for air conditioners, so yours is ready before the hot months.',
    problems: ['Not cooling', 'Water dripping inside', 'Noisy when running', 'Due for a cleaning'],
    tip: 'Tell us whether it is a split or window unit, and the brand if you know it.',
  },
  {
    slug: 'tv-repair',
    name: 'TV repair',
    short: 'TV',
    Art: TvArt,
    intro: 'Repairs for televisions with screen, sound or power trouble.',
    problems: ['Won’t turn on', 'Sound but no picture', 'Lines on the screen', 'Broken screen'],
    tip: 'The model number is usually on a sticker on the back of the TV. It helps us check for parts.',
  },
  {
    slug: 'refrigerator-fixes',
    name: 'Refrigerator repair',
    short: 'Fridge',
    Art: FridgeArt,
    intro: 'Repairs for refrigerators that have stopped cooling, leak or will not run properly.',
    problems: ['Not cooling', 'Too much ice', 'Leaking water', 'Won’t start'],
    tip: 'If it has stopped cooling, keep the door closed as much as you can until it is looked at.',
  },
];

export default services;
