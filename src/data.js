export const CALLS = "Input call + induction call + 3 review calls with nutrition experts (1st month)";

export const FIT = "Induction call + post-plan call + 2 review calls with fitness experts (1st month)";

export const plans = [
  { icon:"Heart", name:"Prenatal Care", group:"weight", tag:"Blossom", for:"Expecting mothers", stat:["36+","live group sessions"], cadence:"Diet & fitness reviews twice a month",
    features:[CALLS, FIT, "Customised diet plan with periodic revisions", "36+ live group prenatal workout sessions", "Diet & fitness review calls, twice monthly", "Meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon:"Activity", name:"Postnatal Care", group:"weight", tag:"Queen", for:"New mothers, incl. diastasis recti", stat:["41+","live group sessions"], cadence:"Diet & fitness reviews twice a month",
    features:[CALLS, FIT, "Customised diet plan with periodic revisions", "41+ live group postnatal & DR workout sessions", "Diet & fitness review calls, twice monthly", "Meal plate review and progress follow-up on WhatsApp", "Monthly revisions to diet plan", "Access to recipe vault"] },
  { icon:"User", name:"No Health Conditions", group:"weight", tag:"Pro", for:"Healthy adults", stat:["23+","live group sessions"], cadence:"Diet reviews twice a month",
    features:[CALLS, "Customised diet plan with periodic revisions", "23+ live group workout sessions", "Diet review calls, twice monthly", "Daily meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon:"Stethoscope", name:"With Health Conditions", group:"weight", tag:"Elite", for:"Managing a medical condition", stat:["41+","live group sessions"], cadence:"Diet & fitness reviews twice a month",
    features:[CALLS, FIT, "Customised diet & workout plan with periodic revisions", "41+ live group workout sessions", "Diet & fitness review calls, twice monthly", "Daily meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon:"Dumbbell", name:"Fitness-Based Body Toning Program", group:"tone", tag:"Tone", for:"Building strength & shape", stat:["1:1","video consultations"], cadence:"Progress monitored throughout",
    features:["Smart nutrition guidance", "Exclusive 1:1 video consultations", "Expert-guided fitness training", "Progress monitoring"] },
];

export const COLORS = {
  Blossom:{ g:"linear-gradient(135deg,#ff6fb5,#ff9a3c)", tint:"#ffe0ef", main:"#e8438f" },
  Queen:{ g:"linear-gradient(135deg,#8b7bff,#ff6fd8)", tint:"#e9e4ff", main:"#7a5cf0" },
  Pro:{ g:"linear-gradient(135deg,#3b82f6,#8b7bff)", tint:"#dfeaff", main:"#2f6fe0" },
  Elite:{ g:"linear-gradient(135deg,#ff5a4d,#ffb21f)", tint:"#ffe3dc", main:"#e8452f" },
  Tone:{ g:"linear-gradient(135deg,#ff9a3c,#ffe81f)", tint:"#fff0c2", main:"#c76a08" },
};

export const TINTS = ["#ffe0ef","#e4e8ff","#fff0c2"];

export const testimonials = [
  { name:"Ananya R.", plan:"Prenatal Care · Blossom", quote:"The live prenatal sessions kept me active and confident, and the diet plan was easy to follow every single week." },
  { name:"Meera S.", plan:"Postnatal Care · Queen", quote:"Daily plate reviews on WhatsApp kept me accountable. The postnatal workouts felt safe and made a real difference." },
  { name:"Divya K.", plan:"With Health Conditions · Elite", quote:"My coaches built a plan around my condition. I finally feel in control of my health and my weight." },
];

export const steps = [
  { icon:"Phone", t:"Tell us about you", d:"A short input call covers your goals, routine and health history." },
  { icon:"Video", t:"Meet your coaches", d:"An induction call sets up your diet and workout plan with your experts." },
  { icon:"Chat", t:"Follow along daily", d:"Share meal plates on WhatsApp and join live group sessions." },
  { icon:"Flame", t:"Review and adjust", d:"Twice-monthly review calls keep your plan matched to your progress." },
];

export const faqs = [
  ["How long does a plan run?", "Every plan runs for 6, 9 or 12 months. Pick the length that fits your goal on the plan card."],
  ["Are the workouts live?", "Yes. Weight management plans include live group workout sessions led by fitness experts. The body toning program includes 1:1 video consultations."],
  ["How do meal reviews work?", "You send photos of your meal plates on WhatsApp and your coach follows up on your progress. Daily review is included in the No Health Conditions and With Health Conditions plans."],
  ["Which plan is right if I have a medical condition?", "Choose With Health Conditions (Elite). Your coaches build a diet and workout plan around your condition, and you can mention it on the input call."],
  ["What happens after I choose a plan?", "Our team calls or messages you on WhatsApp within 24 hours to book your input call."],
];
