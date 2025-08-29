// src/config/formConfig.ts
import type { FormConfig } from "../types/formTypes";
import { z } from "zod";

// Simple configuration for quick testing
export const simpleFormConfig: FormConfig = {
  chapters: [
    {
      id: "chapter1",
      title: "Personal Information",
      screens: [
        {
          id: "screen1",
          questions: [
            { 
              id: "firstName", 
              type: "text", 
              label: "What is your first name?", 
              required: true,
              schema: z.string().min(2, "First name must be at least 2 characters") 
            },
            { 
              id: "lastName", 
              type: "text", 
              label: "What is your last name?", 
              required: true,
              schema: z.string().min(2, "Last name must be at least 2 characters") 
            }
          ]
        },
        {
          id: "screen2",
          questions: [
            { 
              id: "gender", 
              type: "radio", 
              label: "Select your gender", 
              required: true,
              options: ["Male", "Female", "Other", "Prefer not to say"],
              schema: z.string().min(1, "Please select your gender")
            },
            { 
              id: "age", 
              type: "radio", 
              label: "What is your age range?", 
              required: true,
              options: ["18-25", "26-35", "36-45", "46-55", "55+"],
              schema: z.string().min(1, "Please select your age range")
            }
          ]
        }
      ]
    },
    {
      id: "chapter2",
      title: "Interests & Preferences",
      screens: [
        {
          id: "screen3",
          questions: [
            { 
              id: "hobbies", 
              type: "checkbox", 
              label: "What are your hobbies? (Select all that apply)", 
              required: true,
              options: ["Reading", "Sports", "Music", "Gaming", "Cooking", "Travel", "Photography", "Art"],
              schema: z.array(z.string()).min(1, "Please select at least one hobby")
            },
            { 
              id: "favoriteColor", 
              type: "radio", 
              label: "What is your favorite color?", 
              required: false,
              options: ["Red", "Blue", "Green", "Yellow", "Purple", "Orange", "Black", "White"],
              schema: z.string().optional()
            }
          ]
        },
        {
          id: "screen4",
          questions: [
            { 
              id: "contactMethod", 
              type: "radio", 
              label: "How would you prefer to be contacted?", 
              required: true,
              options: ["Email", "Phone", "SMS", "Mail"],
              schema: z.string().min(1, "Please select a contact method")
            },
            { 
              id: "newsletter", 
              type: "checkbox", 
              label: "What types of newsletters would you like to receive?", 
              required: false,
              options: ["Weekly updates", "Product announcements", "Special offers", "Industry news"],
              schema: z.array(z.string()).optional()
            }
          ]
        }
      ]
    },
    {
      id: "chapter3",
      title: "Additional Information",
      screens: [
        {
          id: "screen5",
          questions: [
            { 
              id: "location", 
              type: "text", 
              label: "What city do you live in?", 
              required: false,
              schema: z.string().optional()
            },
            { 
              id: "occupation", 
              type: "text", 
              label: "What is your occupation?", 
              required: false,
              schema: z.string().optional()
            }
          ]
        },
        {
          id: "screen6",
          questions: [
            { 
              id: "feedback", 
              type: "text", 
              label: "Any feedback or suggestions for us?", 
              required: false,
              schema: z.string().optional()
            },
            { 
              id: "referralSource", 
              type: "radio", 
              label: "How did you hear about us?", 
              required: false,
              options: ["Social Media", "Search Engine", "Friend/Family", "Advertisement", "Other"],
              schema: z.string().optional()
            }
          ]
        }
      ]
    }
  ]
};

// Export the configuration you want to use
export const formConfig = simpleFormConfig;