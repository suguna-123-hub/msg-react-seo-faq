
export const faqConfig = {
  heading: "Frequently Asked Questions",
  subtitle:
    "Find answers to the questions you may have about our services.",
  searchPlaceholder: "Search your questions...",
  allCategory: "All Questions",
  emptyTitle: "No questions found",
  emptyDescription:
    "Try another keyword or choose a different category.",
};

export const faqCategories = [
  "General",
  "SEO",
  "Technical",
];

export const faqData = [
  {
    id: 1,
    category: "General",
    question: "What is an FAQ section?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "An FAQ section provides answers to common questions. It helps visitors find useful information quickly without contacting customer support.",
          },
        ],
      },
    ],
  },

  {
    id: 2,
    category: "SEO",
    question: "What is FAQPage JSON-LD?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "FAQPage JSON-LD is structured data that helps search engines understand questions and their answers on a webpage. Read the ",
          },
          {
            type: "link",
            label: "Google documentation",
            url:
              "https://developers.google.com/search/docs/appearance/structured-data/faqpage",
          },
          {
            type: "text",
            value: " to learn more.",
          },
        ],
      },
    ],
  },

  {
    id: 3,
    category: "SEO",
    question:
      "Why use the same data for the accordion and JSON-LD?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "Using one data source keeps the visible FAQ questions and structured data consistent. When we update an answer, both versions automatically receive the same changes.",
          },
        ],
      },
    ],
  },

  {
    id: 4,
    category: "SEO",
    question: "Why does JSON-LD include hidden FAQs?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "The JSON-LD uses the complete FAQ array, even when visitors filter or search the questions. The content must still be available to visitors on the page, including inside collapsed accordion items.",
          },
        ],
      },
    ],
  },

  {
    id: 5,
    category: "Technical",
    question:
      "Can I open multiple FAQ answers at once?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "Yes. The allowMultiple property controls this behaviour. When enabled, visitors can open multiple answers. When disabled, only one answer stays open at a time.",
          },
        ],
      },
    ],
  },

  {
    id: 6,
    category: "Technical",
    question: "Is this FAQ component mobile-friendly?",
    answer: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            value:
              "Yes. The component adjusts to mobile, tablet and desktop screens. Category filters can scroll horizontally on smaller screens.",
          },
        ],
      },
    ],
  },
];
