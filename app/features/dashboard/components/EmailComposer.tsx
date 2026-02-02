"use client";

import { useState } from "react";
import Card from "../../../components/ui/Card";

type Props = {
  to?: string;
  subject?: string;
  body?: string;
};

export default function EmailComposer({ to = "", subject = "", body = "" }: Props) {
  const [toValue, setTo] = useState(to);
  const [subjectValue, setSubject] = useState(subject);
  const [bodyValue, setBody] = useState(body);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-zinc-400">Email Draft</div>
          <div className="mt-1 text-base font-semibold">Compose Message</div>
        </div>
        <button className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-black">
          Send
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <input
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none"
          placeholder="To"
          value={toValue}
          onChange={(e) => setTo(e.target.value)}
        />
        <input
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none"
          placeholder="Subject"
          value={subjectValue}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          className="min-h-[140px] w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none"
          placeholder="Email body..."
          value={bodyValue}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>
    </Card>
  );
}
