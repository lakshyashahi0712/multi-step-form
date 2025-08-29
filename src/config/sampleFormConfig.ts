// src/config/sampleFormConfig.ts
import type { FormConfig } from "../types/formTypes";
import { z } from "zod";

export const sampleFormConfig: FormConfig = {
  chapters: [
    {
      id: "personal-info",
      title: "Personal Information",
      screens: [
        {
          id: "basic-details",
          questions: [
            {
              id: "firstName",
              type: "text",
              label: "First Name",
              required: true,
              schema: z.string().min(2, "First name must be at least 2 characters")
            },
            {
              id: "lastName",
              type: "text",
              label: "Last Name",
              required: true,
              schema: z.string().min(2, "Last name must be at least 2 characters")
            },
            {
              id: "email",
              type: "text",
              label: "Email Address",
              required: true,
              schema: z.string().email("Please enter a valid email address")
            }
          ]
        },
        {
          id: "demographics",
          questions: [
            {
              id: "age",
              type: "radio",
              label: "Age Range",
              required: true,
              options: ["18-24", "25-34", "35-44", "45-54", "55-64", "65+"],
              schema: z.string().min(1, "Please select your age range")
            },
            {
              id: "gender",
              type: "radio",
              label: "Gender Identity",
              required: false,
              options: ["Male", "Female", "Non-binary", "Other", "Prefer not to say"],
              schema: z.string().optional()
            }
          ]
        }
      ]
    },
    {
      id: "preferences",
      title: "Preferences & Interests",
      screens: [
        {
          id: "interests",
          questions: [
            {
              id: "hobbies",
              type: "checkbox",
              label: "What are your main interests? (Select all that apply)",
              required: true,
              options: [
                "Technology & Programming",
                "Sports & Fitness",
                "Arts & Crafts",
                "Music & Entertainment",
                "Reading & Writing",
                "Travel & Adventure",
                "Cooking & Food",
                "Gaming",
                "Photography",
                "Gardening"
              ],
              schema: z.array(z.string()).min(1, "Please select at least one interest")
            }
          ]
        },
        {
          id: "communication",
          questions: [
            {
              id: "contactMethod",
              type: "radio",
              label: "Preferred Contact Method",
              required: true,
              options: ["Email", "Phone", "SMS", "In-app notifications"],
              schema: z.string().min(1, "Please select a contact method")
            },
            {
              id: "notifications",
              type: "checkbox",
              label: "What types of notifications would you like to receive?",
              required: false,
              options: [
                "Product updates",
                "Special offers",
                "Weekly newsletter",
                "Event invitations",
                "Security alerts"
              ],
              schema: z.array(z.string()).optional()
            },
            {
              id: "frequency",
              type: "radio",
              label: "How often would you like to hear from us?",
              required: true,
              options: ["Daily", "Weekly", "Monthly", "Only important updates"],
              schema: z.string().min(1, "Please select a frequency")
            }
          ]
        }
      ]
    },
    {
      id: "professional",
      title: "Professional Background",
      screens: [
        {
          id: "work-info",
          questions: [
            {
              id: "jobTitle",
              type: "text",
              label: "Current Job Title",
              required: false,
              schema: z.string().optional()
            },
            {
              id: "industry",
              type: "radio",
              label: "Industry",
              required: false,
              options: [
                "Technology",
                "Healthcare",
                "Finance",
                "Education",
                "Retail",
                "Manufacturing",
                "Government",
                "Non-profit",
                "Other",
                "Student",
                "Unemployed"
              ],
              schema: z.string().optional()
            }
          ]
        },
        {
          id: "experience",
          questions: [
            {
              id: "experience",
              type: "radio",
              label: "Years of Professional Experience",
              required: false,
              options: ["0-2 years", "3-5 years", "6-10 years", "11-15 years", "16+ years"],
              schema: z.string().optional()
            },
            {
              id: "skills",
              type: "checkbox",
              label: "Technical Skills (if applicable)",
              required: false,
              options: [
                "JavaScript/TypeScript",
                "Python",
                "Java",
                "C#/.NET",
                "React/Vue/Angular",
                "Node.js",
                "Database Management",
                "Cloud Platforms (AWS/Azure/GCP)",
                "DevOps/CI-CD",
                "Mobile Development",
                "Data Analysis",
                "Machine Learning",
                "UI/UX Design",
                "Project Management"
              ],
              schema: z.array(z.string()).optional()
            }
          ]
        }
      ]
    },
    {
      id: "feedback",
      title: "Feedback & Additional Info",
      screens: [
        {
          id: "experience-rating",
          questions: [
            {
              id: "satisfaction",
              type: "radio",
              label: "How would you rate your overall experience so far?",
              required: true,
              options: ["Excellent", "Good", "Fair", "Poor", "Very Poor"],
              schema: z.string().min(1, "Please provide a rating")
            },
            {
              id: "recommendation",
              type: "radio",
              label: "How likely are you to recommend us to a friend?",
              required: true,
              options: [
                "Very likely",
                "Somewhat likely", 
                "Neutral",
                "Somewhat unlikely",
                "Very unlikely"
              ],
              schema: z.string().min(1, "Please select an option")
            }
          ]
        },
        {
          id: "final-thoughts",
          questions: [
            {
              id: "improvements",
              type: "text",
              label: "What could we improve? (Optional)",
              required: false,
              schema: z.string().optional()
            },
            {
              id: "referralSource",
              type: "radio",
              label: "How did you hear about us?",
              required: false,
              options: [
                "Search engine (Google, Bing, etc.)",
                "Social media",
                "Friend or colleague",
                "Online advertisement",
                "Blog or article",
                "Conference or event",
                "Other"
              ],
              schema: z.string().optional()
            },
            {
              id: "additionalComments",
              type: "text",
              label: "Any additional comments or suggestions?",
              required: false,
              schema: z.string().optional()
            }
          ]
        }
      ]
    }
  ]
};