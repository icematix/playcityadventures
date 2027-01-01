"use client";

import dynamic from "next/dynamic";

/** Loaded apart from the page, so the shop's own code does not grow and nothing loads when the module is off. */
export const GuideJourneyLoader = dynamic(() => import("./tracking").then((module) => module.GuideJourney), { ssr: false });
