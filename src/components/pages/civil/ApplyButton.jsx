import React from "react";
import { ArrowRight } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/config/site";

// The one next step on the Civil page.
const ApplyButton = () => (
  <a
    href={GOOGLE_FORM_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 rounded-lg font-semibold font-secondary hover:bg-[#d63820] transition-colors">
    Apply for the Next Batch <ArrowRight className="w-5 h-5" />
  </a>
);

export default ApplyButton;
