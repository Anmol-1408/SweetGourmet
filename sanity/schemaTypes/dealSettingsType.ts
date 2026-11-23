import { ClockIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const dealSettingsType = defineType({
  name: "dealSettings",
  title: "Deal Countdown",
  type: "document",
  icon: ClockIcon,
  fields: [
    defineField({
      name: "endDate",
      title: "Deal End Date & Time",
      type: "datetime",
      description:
        "Set the date and time when the deal countdown should reach zero.",
      initialValue: () =>
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      endDate: "endDate",
    },
    prepare({ endDate }) {
      return {
        title: "Deal Countdown",
        subtitle: endDate
          ? `Ends ${new Date(endDate).toLocaleString()}`
          : "Set a deal end date and time",
      };
    },
  },
});
