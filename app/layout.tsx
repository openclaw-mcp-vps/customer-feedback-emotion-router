import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeedbackRouter — Route Angry Customer Feedback Instantly",
  description: "Analyzes customer feedback sentiment and automatically routes urgent/angry messages to the right team members via email and Slack."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2ca6e97d-2b4b-4f02-b71f-606541afaa29"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
