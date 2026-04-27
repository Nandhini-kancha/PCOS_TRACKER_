import surya from "../assets/images/surya-namaskar.jpg";
import bhujang from "../assets/images/bhujangasana.jpg";
import utkatasana from "../assets/images/utkatasana.jpg";
import tadasana from "../assets/images/tadasana.jpg";
import brisk from "../assets/images/brisk-walk.jpg";
import hiit from "../assets/images/hiit.jpg";
import stretching from "../assets/images/stretching.jpg";

const plans = {
  HORMONE_BALANCE: {
    yoga: [
      {
        name: "Surya Namaskar",
        duration: "5-10 mins",
        description: "Improves flexibility, metabolism, hormone balance.",
        steps: [
          "Stand straight in Namaste",
          "Raise arms and arch back",
          "Bend forward",
          "Go to plank",
          "Chaturanga → Upward Dog → Downward Dog",
          "Return to standing"
        ],
        image: surya
      },
      {
        name: "Bhujangasana",
        duration: "2-3 mins",
        description: "Stimulates ovaries and lower back.",
        steps: [
          "Lie flat",
          "Lift chest",
          "Hold 20 seconds"
        ],
        image: bhujang
      }
    ],
    workouts: [
      {
        name: "Brisk Walking",
        duration: "20 mins",
        description: "Improves insulin sensitivity.",
        steps: [
          "Walk fast",
          "Maintain posture",
          "Consistent breathing"
        ],
        image: brisk
      }
    ]
  },

  WEIGHT_LOSS: {
    yoga: [
      {
        name: "Utkatasana",
        duration: "3-5 mins",
        description: "Burns calories, strengthens core.",
        steps: [
          "Raise arms",
          "Sit like chair",
          "Hold 30 sec"
        ],
        image: utkatasana
      }
    ],
    workouts: [
      {
        name: "HIIT",
        duration: "15 mins",
        description: "Fat burning workout.",
        steps: [
          "Jumping jacks",
          "Squats",
          "Lunges",
          "Repeat"
        ],
        image: hiit
      }
    ]
  },

  MAINTENANCE: {
    yoga: [
      {
        name: "Tadasana",
        duration: "2-3 mins",
        description: "Improves posture.",
        steps: [
          "Stand straight",
          "Stretch up",
          "Hold"
        ],
        image: tadasana
      }
    ],
    workouts: [
      {
        name: "Stretching",
        duration: "10 mins",
        description: "Improves flexibility.",
        steps: [
          "Full body stretch",
          "Hold each 20 sec"
        ],
        image: stretching
      }
    ]
  }
};

export const getExercisePlan = (type) => {
  return plans[type] || plans["HORMONE_BALANCE"];
};