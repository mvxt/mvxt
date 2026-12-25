import type { Metadata } from "next";

import AppLink from '@/components/AppLink';

export const metadata: Metadata = {
  title: "Home - Michael Vinh Xuan Thanh",
  description: "Michael Vinh Xuan Thanh is a Lead Sales Engineer, software developer, and musician. Read more about his previous and ongoing projects."
};

export default function Home() {
  return (
    <>
      <p>{"Hi, I'm Michael. My coworkers call me Vinny."}</p>
      <p>Currently a Senior Field Engineer at <AppLink href="https://cursor.com/">Cursor</AppLink>. I work in technical sales, make music, write, and develop stuff.</p>
      <ul className="list-disc pl-8">
        <li><b>I dabble in indie music, which you can find</b> on my <AppLink href="/music">music page</AppLink>.</li>
        <li><b>I cook for fun</b>, so you can find my recipes <AppLink href="/recipes">here</AppLink>.</li>
        <li><b>All of my past projects</b> can be found <AppLink href="/projects">here</AppLink>.</li>
        <li><b>For my technical work history</b>, visit <AppLink href="/resume">my résumé</AppLink>.</li>
        <li><b>For random links and resources</b>, visit the <AppLink href="/resources">resources page</AppLink>.</li>
        <li><b>To contact me</b>, reach me at michael(DOT)thanh(AT)mvxt.me or via one of my social profiles in the footer.</li>
      </ul>
      <p>Thanks for stopping by.</p>
    </>
  );
}
