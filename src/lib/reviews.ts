export type Review = { name: string; text: string; courses?: string[] };

// Copied from the review images the institute supplied. Keep students' own wording, and add only real reviews.
// `courses` lists the course slugs the student names in the review.
export const REVIEWS: Review[] = [
  { name: "Aniqa Bano", courses: ["quickbooks-online-bookkeeping", "upwork-freelancing"], text: "I’ve been taking courses on QuickBooks and Upwork at Arts of Freelancing. The environment there is very supportive and welcoming, and I really enjoyed the class. Everything was taught in a simple and practical way. It helped me understand how to present my work and feel more confident.\nI’m truly grateful for this learning experience. It really gave me clarity on the practical side of getting started, and I’m also grateful for all the guidance shared with us." },
  { name: "Sarwar Bhatti", text: "Sir Hamid is a great teacher! He is patient, knowledgeable, and always willing to help✅. His lectures are engaging and informative, and he makes sure that every student understands the material. I highly recommend him!" },
  { name: "Nadia Shaikh", courses: ["quickbooks-online-bookkeeping"], text: "I had an amazing experience learning the QuickBooks Online & Bookkeeping course with Sir Hamid Tariq at Art of Freelancing Institute. The way he explains complex accounting concepts and practically applies them to freelancing is commendable. Thank you, Sir, for your continuous support and guidance!" },
  { name: "Junaid Alam", courses: ["quickbooks-online-bookkeeping"], text: "I had a great experience with Art of Freelancing Institute. I learned QuickBooks and Bookkeeping here, and the learning experience was amazing. The teaching method is excellent, and everything was explained in an easy and understandable way. I am completely satisfied with their services and highly recommend this institute to anyone who wants to learn QuickBooks and Bookkeeping. Highly recommended! ❤️" },
  { name: "Amna Rajput", text: "it was a very good experience in Art of Freelancing. I've learned a lot from sir Hamid, he's an amazing and very thoughtful teacher. simply the best lecturer i've ever known. i would highly recommend him to anyone interested in learning about amazon and freelancing. my overall experience in Art of Freelancing was sublime. specially because of sir Hamid, i look up to him. thank you very much and i will always remember you." },
  { name: "Adnan Siddiqui", text: "Art of Freelancing is an excellent and highly professional institute. My experience here has been truly wonderful. Sir Hamid is a remarkable teacher with great teaching skills. I have learned a great deal from him and I would be very happy to continue learning more under his guidance in the future as well." },
  { name: "Abdul Basit", text: "Art of freelancing in one the best institute for Amazon & freelancing courses , great experience with Sir Hamid Tariq and his team they do their best to help struggling children to clear their mindset , I'm glad to be the part of AOF , highly recommended for those who want to learn some skills." },
  { name: "Muskan Zia", text: "Best institute for freelancers and hustlers, Sir always make student's mindset stronger and stronger everyday . I'm more confident now after taking sessions . Highly recommended for struggling student's.." },
  { name: "Rabb Nawaz Khan", text: "Highly recommended! Best Institute in Karachi to learn Skill courses and freelancing!\nFrom Sir Hamid Tariq 🖤👌" },
  { name: "Arif Nisar", text: "sir hamid tariq has a good mentor and best learning for students I have good experience with art of freelancing" },
  { name: "Namal Nasir", text: "Great mentor ship by Sir Hamid\nHighly recommend" },
];

export const FEATURED_REVIEWS = REVIEWS.slice(0, 3);

export function getCourseReviews(slug: string): Review[] {
  return REVIEWS.filter((review) => review.courses?.includes(slug));
}
