/**
 * Plan detail pages (/monthly-meal-plans/[slug]).
 * Prices come from ./pricing (the rate card) and menus from ./menu — never typed here.
 */
import {
  KITCHEN_HOURS,
  MEAL_TIMES,
  MONTHLY_PRICES,
  POLICY,
  formatInr,
  mealsPerMonth,
  perMealPrice,
  type Diet,
  type MealsPerDay,
} from './pricing';

export type Meal = 'breakfast' | 'lunch' | 'dinner';

export interface PlanDetail {
  slug: string;
  title: string;
  /** Short name used in cards and the enquiry dialog. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  /** Monthly plans have a fixed price; group plans are quoted. */
  meals?: MealsPerDay;
  diets: Diet[];
  image: string;
  imageAlt: string;
  tagline: string;
  overview: string;
  suitableFor: string[];
  features: string[];
  menuMeals: Meal[];
  faqs: Array<{ question: string; answer: string }>;
}

const v = (meals: MealsPerDay) => formatInr(MONTHLY_PRICES.veg[meals]);
const nv = (meals: MealsPerDay) => formatInr(MONTHLY_PRICES.nonveg[meals]);
const pm = (diet: Diet, meals: MealsPerDay) => formatInr(perMealPrice(diet, meals));

const PAUSE_FAQ = {
  question: 'Can I pause my plan when I travel?',
  answer: `Yes. Message us on WhatsApp at least ${POLICY.pauseNoticeHours} hours ahead (${POLICY.pauseCutoff}). You can pause up to ${POLICY.maxPauseDaysPerMonth} days a month, and your plan is extended by the days you paused.`,
};

const DELIVERY_FAQ = {
  question: 'Is doorstep delivery included?',
  answer: `Single subscriptions are self-pickup from our kitchen in Nizam Nagar, Hindpiri. Groups of ${POLICY.deliveryMinGroup} or more subscribers at the same address get doorstep delivery.`,
};

export const DEDICATED_PLANS: Record<string, PlanDetail> = {
  'veg-monthly-meal-plan': {
    slug: 'veg-monthly-meal-plan',
    title: 'Vegetarian monthly plan',
    name: 'Vegetarian · Lunch + dinner',
    metaTitle: `Veg Monthly Meal Plan Ranchi | ${v(2)}/month Tiffin Service`,
    metaDescription: `Vegetarian monthly tiffin in Ranchi: lunch and dinner every day, a menu that changes daily, with Matar Paneer, Dal Bhaat Chokha, Veg Biryani and Shahi Paneer specials. ${v(2)}/month (${pm('veg', 2)} a meal).`,
    badge: 'Pure veg',
    meals: 2,
    diets: ['veg'],
    image: '/images/veg_plan.png',
    imageAlt: 'Vegetarian thali with dal, paneer, sabzi, rice and roti',
    tagline: 'Home-style lunch and dinner every day, with a paneer or biryani special on non-veg days.',
    overview:
      'Our most popular plan for students, exam aspirants and working professionals who want simple, nourishing vegetarian food without cooking. You get two fresh meals a day, 60 a month. Lunch is the classic Ranchi R.D.S.B (rice, dal, sabzi, bhujia) and dinner is roti, dal and a home-style sabzi. On the days non-veg subscribers get their specials, you get a vegetarian special instead.',
    suitableFor: [
      'Students and exam aspirants in Lalpur, Circular Road and nearby',
      'College students in PGs and private hostels',
      'Working professionals who want lunch and dinner sorted',
      'Pure vegetarians who want food cooked apart from non-veg',
    ],
    features: [
      `Lunch + dinner every day: ${mealsPerMonth(2)} meals a month`,
      'Veg specials: Matar Paneer (Wed lunch), Dal Bhaat Chokha (Fri lunch), Veg Dum Biryani (Fri dinner), Shahi Paneer (Sun dinner)',
      '4 rotis or phulkas, dal, rice, sabzi, bhujia and sides with every meal',
      'RO-filtered water and sunflower oil; no soda or artificial colour',
      'Veg food prepared on separate counters with separate utensils',
    ],
    menuMeals: ['lunch', 'dinner'],
    faqs: [
      {
        question: 'How much is the vegetarian monthly plan?',
        answer: `${v(2)} a month for lunch and dinner every day (60 meals), which works out to ${pm('veg', 2)} a meal.`,
      },
      {
        question: 'What do vegetarians get on non-veg days?',
        answer:
          'On Wednesday, Friday and Sunday you get a vegetarian special: Matar Paneer (Wed lunch), Dal Bhaat Chokha (Fri lunch), Royal Veg Dum Biryani (Fri dinner) and Shahi Paneer with gulab jamun (Sun dinner).',
      },
      PAUSE_FAQ,
      DELIVERY_FAQ,
    ],
  },

  'non-veg-monthly-meal-plan': {
    slug: 'non-veg-monthly-meal-plan',
    title: 'Non-vegetarian monthly plan',
    name: 'Non-vegetarian · Lunch + dinner',
    metaTitle: `Non-Veg Monthly Meal Plan Ranchi | ${nv(2)}/month, 4 Non-Veg Meals a Week`,
    metaDescription: `Non-veg monthly tiffin in Ranchi: lunch and dinner every day with fish curry, egg curry, chicken biryani and chicken curry every week. ${nv(2)}/month (${pm('nonveg', 2)} a meal).`,
    badge: 'Most chosen',
    meals: 2,
    diets: ['nonveg'],
    image: '/images/nonveg_plan.png',
    imageAlt: 'Chicken curry with rice and roti',
    tagline: 'Everything in the veg plan, plus four non-veg meals every week.',
    overview:
      'For people who want home food with regular fish, egg and chicken. You get lunch and dinner every day (60 meals a month). Four of those meals each week are non-veg: Rohu fish curry on Wednesday lunch, egg curry on Friday lunch, Hyderabadi chicken dum biryani on Friday dinner and Dehati chicken curry on Sunday dinner. Every other meal is the same home-style veg menu.',
    suitableFor: [
      'Hostel and PG students who miss Sunday chicken and Friday biryani',
      'Gym-goers who want regular protein',
      'Working professionals who want lunch and dinner sorted',
      'Fish, egg and chicken lovers who want clean home cooking',
    ],
    features: [
      `Lunch + dinner every day: ${mealsPerMonth(2)} meals a month`,
      '4 non-veg meals a week: fish curry, egg curry, chicken biryani, chicken curry',
      'Non-veg cooked on separate counters with separate knives and kadhais',
      'Fish and chicken bought fresh for the day',
      'RO-filtered water and sunflower oil; no soda or artificial colour',
    ],
    menuMeals: ['lunch', 'dinner'],
    faqs: [
      {
        question: 'How many non-veg meals do I get?',
        answer:
          'Four a week: Rohu fish curry (Wed lunch), egg curry (Fri lunch), Hyderabadi chicken dum biryani (Fri dinner) and Dehati chicken curry (Sun dinner).',
      },
      {
        question: 'How much is the non-veg monthly plan?',
        answer: `${nv(2)} a month for lunch and dinner every day (60 meals), which works out to ${pm('nonveg', 2)} a meal.`,
      },
      {
        question: 'Can I get the veg special instead on a fasting day?',
        answer: 'Yes. Tell us on WhatsApp by 10 AM and we’ll give you the vegetarian special for that meal.',
      },
      PAUSE_FAQ,
    ],
  },

  'single-meal-plan': {
    slug: 'single-meal-plan',
    title: 'One meal a day plan',
    name: 'One meal a day · Lunch or dinner',
    metaTitle: `1 Meal a Day Tiffin Plan Ranchi | ${v(1)}/month Lunch or Dinner`,
    metaDescription: `One meal a day tiffin in Ranchi: choose lunch or dinner, 30 meals a month. ${v(1)}/month veg, ${nv(1)}/month non-veg.`,
    badge: 'Lightest on budget',
    meals: 1,
    diets: ['veg', 'nonveg'],
    image: '/images/takeaway.png',
    imageAlt: 'Packed lunch box with rice, dal and sabzi',
    tagline: 'Just lunch or just dinner, every day of the month.',
    overview: `Not everyone needs two meals. If your PG gives dinner but not lunch, or you cook at home and only want a hot lunch, this plan gives you one fresh meal a day, 30 a month. Pick lunch (${MEAL_TIMES.lunch}) or dinner (${MEAL_TIMES.dinner}).`,
    suitableFor: [
      'PG residents whose hostel only gives one meal',
      'Office staff and shop owners who want a dependable lunch',
      'Students at day-long coaching classes',
      'Anyone who cooks one meal and wants the other sorted',
    ],
    features: [
      `${mealsPerMonth(1)} meals a month: lunch or dinner`,
      `${v(1)}/month veg (${pm('veg', 1)} a meal) · ${nv(1)}/month non-veg (${pm('nonveg', 1)} a meal)`,
      'Same daily-changing menu as the two-meal plans',
      `Pause up to ${POLICY.maxPauseDaysPerMonth} days a month with ${POLICY.pauseNoticeHours} hours’ notice`,
    ],
    menuMeals: ['lunch', 'dinner'],
    faqs: [
      {
        question: 'How much is the one meal a day plan?',
        answer: `${v(1)} a month for veg and ${nv(1)} a month for non-veg, for 30 meals.`,
      },
      {
        question: 'Can I switch between lunch and dinner?',
        answer: 'Your plan is set to lunch or dinner so we can plan the kitchen, but you can switch with one day’s notice on WhatsApp.',
      },
      PAUSE_FAQ,
      DELIVERY_FAQ,
    ],
  },

  'full-board-meal-plan': {
    slug: 'full-board-meal-plan',
    title: 'Full board: breakfast, lunch and dinner',
    name: 'Full board · Three meals a day',
    metaTitle: `Full Board 3 Meals a Day Mess Ranchi | ${v(3)}–${nv(3)}/month`,
    metaDescription: `Breakfast, lunch and dinner every day in Ranchi: 90 meals a month. ${v(3)}/month veg (${pm('veg', 3)} a meal), ${nv(3)}/month non-veg.`,
    badge: 'Best value per meal',
    meals: 3,
    diets: ['veg', 'nonveg'],
    image: '/images/thali_top.png',
    imageAlt: 'A full thali from above with dal, paneer, sabzi, rice and rotis',
    tagline: 'All three meals sorted, at our lowest price per meal.',
    overview:
      'Our complete plan for students and professionals who don’t want to think about food at all. Every day you get a hot breakfast (paratha, idli sambar, kachori, chole bhature, poha, dhuska or puri sabzi), a full R.D.S.B lunch and a home-style dinner: 90 meals a month.',
    suitableFor: [
      'Full-time JEE, NEET and UPSC aspirants',
      'Hostels and PGs without their own kitchen',
      'People who have just moved to Ranchi for work or an internship',
      'Parents who want their children eating properly three times a day',
    ],
    features: [
      `${mealsPerMonth(3)} meals a month: breakfast, lunch and dinner`,
      `${v(3)}/month veg (${pm('veg', 3)} a meal) · ${nv(3)}/month non-veg (${pm('nonveg', 3)} a meal)`,
      `Breakfast ${MEAL_TIMES.breakfast} · Lunch ${MEAL_TIMES.lunch} · Dinner ${MEAL_TIMES.dinner}`,
      'Non-veg plan includes the four weekly non-veg meals',
    ],
    menuMeals: ['breakfast', 'lunch', 'dinner'],
    faqs: [
      {
        question: 'How much is the full board plan?',
        answer: `${v(3)} a month for veg and ${nv(3)} a month for non-veg, for 90 meals. That is ${pm('veg', 3)} and ${pm('nonveg', 3)} a meal, our lowest prices.`,
      },
      {
        question: 'What time is breakfast?',
        answer: `Breakfast is served hot from ${MEAL_TIMES.breakfast} every day.`,
      },
      PAUSE_FAQ,
      DELIVERY_FAQ,
    ],
  },

  'corporate-group-meal-plan': {
    slug: 'corporate-group-meal-plan',
    title: 'Offices, PGs and groups of 5+',
    name: 'Group & office plan',
    metaTitle: 'Group & Office Meal Plan Ranchi | Doorstep Tiffin Delivery for 5+',
    metaDescription: `Doorstep tiffin delivery in Ranchi for offices, PGs, hostels and coaching institutes with ${POLICY.deliveryMinGroup} or more people. Custom timings, one monthly bill.`,
    badge: `Delivery for ${POLICY.deliveryMinGroup}+`,
    diets: ['veg', 'nonveg'],
    image: '/images/gallery_pack.png',
    imageAlt: 'Sealed meal trays packed for a group order',
    tagline: 'Hot meals delivered to your office, PG or hostel at a time that suits you.',
    overview: `Individual subscriptions are self-pickup, but any office, flat, PG, hostel or coaching institute with ${POLICY.deliveryMinGroup} or more people at one address gets doorstep delivery. Meals go out in insulated containers so they arrive hot, at the time your team eats.`,
    suitableFor: [
      'Offices and startup teams that want daily lunch',
      `Groups of ${POLICY.deliveryMinGroup}+ roommates or floor-mates in a PG`,
      'Coaching institutes and hostels outsourcing daily meals',
      'Shops, showrooms and bank branches',
    ],
    features: [
      `Doorstep delivery for ${POLICY.deliveryMinGroup} or more people at one address`,
      'Delivery time set to your lunch or shift hours',
      'Veg, non-veg or a mix, in any ratio',
      'One monthly bill, payable by UPI or bank transfer',
      'Price quoted on headcount and meals per day',
    ],
    menuMeals: ['lunch', 'dinner'],
    faqs: [
      {
        question: 'What is the minimum group size for delivery?',
        answer: `${POLICY.deliveryMinGroup} or more subscribers at the same delivery address.`,
      },
      {
        question: 'How is the price worked out?',
        answer: `It depends on headcount, meals per day and the veg/non-veg mix. Individual plans start at ${v(1)} a month; send us your numbers on WhatsApp for a quote.`,
      },
      {
        question: 'How do we pay?',
        answer: 'One monthly bill for the whole group, paid in advance by UPI or bank transfer.',
      },
    ],
  },
};

export const PLANS_SLUGS = Object.keys(DEDICATED_PLANS);

export function getPlanBySlug(slug: string): PlanDetail | undefined {
  return DEDICATED_PLANS[slug];
}

export { KITCHEN_HOURS };
