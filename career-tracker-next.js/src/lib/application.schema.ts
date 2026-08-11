import { z } from "zod";

export const applicationSchema = z.object({
  company: z
    .string()
    .trim()
    .min(
      2,
      "Please enter the company name."
    )
    .max(
      50,
      "Company name must be less than 50 characters."
    )
    .regex(
      /^[a-zA-Z0-9\s&.,'-]+$/,
      "Company name contains invalid characters."
    ),

  position: z
    .string()
    .trim()
    .min(
      3,
      "Please enter a valid job title."
    )
    .max(
      100,
      "Position title must be less than 100 characters."
    ),

  location: z
    .string()
    .trim()
    .min(
      2,
      "Please specify the job location."
    )
    .max(
      100,
      "Location must be less than 100 characters."
    ),

  status: z
    .string()
    .min(
      1,
      "Please select an application status."
    )
    .refine(
      (value) =>
        [
          "Applied",
          "Interview",
          "Accepted",
          "Rejected",
        ].includes(value),
      {
        message:
          "Please select a valid application status.",
      }
    ),

  applicationDate: z
    .string()
    .min(
      1,
      "Please select the application date."
    )
    .refine(
      (date) => {
        const selectedDate = new Date(date);
        const today = new Date();

        today.setHours(
          23,
          59,
          59,
          999
        );

        return selectedDate <= today;
      },
      {
        message:
          "Application date cannot be in the future.",
      }
    ),

  notes: z
    .string()
    .trim()
    .max(
      500,
      "Notes cannot exceed 500 characters."
    )
    .optional(),
});

export type ApplicationFormData =
  z.infer<typeof applicationSchema>;