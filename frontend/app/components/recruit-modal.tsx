"use client";

import { useId, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { sendInvitation } from "../invitations";
import { PixelCorners } from "./pixel-corners";

type RecruitModalProps = {
  playerName: string;
  level: number;
  children: ReactNode;
};

export function RecruitModal({ playerName, level, children }: RecruitModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const feedback = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const close = () => dialog.current?.close();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = status === "sending";

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")) {
      if (!field.value.trim()) {
        field.setCustomValidity("Please enter more than just spaces.");
        field.reportValidity();
        return;
      }
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    pending.current = true;
    setStatus("sending");
    try {
      await sendInvitation(data, playerName);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
      requestAnimationFrame(() => {
        if (dialog.current?.open) feedback.current?.scrollIntoView({ block: "nearest" });
      });
    }
  }

  return (
    <>
      <button
        type="button"
        className="profile-link"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={(event) => {
          event.currentTarget.focus();
          dialog.current?.showModal();
          dialog.current?.querySelector("input")?.focus();
        }}
      >
        Recruit player
      </button>
      <dialog
        ref={dialog}
        id={id}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => {
          if (!pending.current) setStatus("idle");
        }}
        className="recruit-modal m-auto w-[min(40rem,calc(100%-1.5rem))] overflow-hidden font-mono text-base font-normal"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <form
          className="card-bar relative border"
          onSubmit={submit}
          onInput={(event) => {
            const field = event.target;
            if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
              field.setCustomValidity("");
            }
            if (!pending.current) setStatus("idle");
          }}
        >
          <PixelCorners />
          <div className="card-bar flex min-h-14 items-center justify-between border-b pr-3 pl-5 sm:pl-7">
            <h2 id={`${id}-title`} className="flex items-center gap-3 font-semibold tracking-wider uppercase sm:text-lg">
              <svg aria-hidden="true" width="24" height="18" viewBox="0 0 16 12" fill="currentColor" shapeRendering="crispEdges">
                <path fillRule="evenodd" d="M0 0h16v12H0zM1 1v10h14V1z" />
                <path d="M1 1h2v1h2v1h2v1h2V3h2V2h2V1h2v2h-2v1h-2v1H9v1H7V5H5V4H3V3H1zM1 9h2V8h2V7h1v2H4v1H1zm14 0h-2V8h-2V7h-1v2h2v1h3z" />
              </svg>
              Recruit player
            </h2>
            <button type="button" aria-label="Close invitation" className="grid size-11 place-items-center hover:bg-current/10" onClick={close}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 9 9" fill="currentColor">
                <path d="M0 0h2v1h1v1h1v1h1V2h1V1h1V0h2v2H8v1H7v1H6v1h1v1h1v1h1v2H7V8H6V7H5V6H4v1H3v1H2v1H0V7h1V6h1V5h1V4H2V3H1V2H0z" />
              </svg>
            </button>
          </div>
          <div className="grid max-h-[calc(100dvh-6rem)] gap-4 overflow-y-auto overscroll-contain px-4 py-5 sm:gap-5 sm:px-7 sm:py-6">
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="recruit-portrait card-bar size-16 shrink-0 overflow-hidden border sm:size-20">
                {children}
              </div>
              <div id={`${id}-description`}>
                <p className="profile-subtitle text-xs sm:text-sm">Send a guild invitation to</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <strong className="font-sans text-lg leading-tight font-extrabold tracking-tight sm:text-2xl">{playerName}</strong>
                  <span className="recruit-level px-1.5 py-0.5 text-xs font-bold">LVL {level}</span>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                Guild / Company name
                <input name="company_name" autoComplete="organization" placeholder="Enter company name" readOnly={sending} required />
              </label>
              <label>
                Recruiter name
                <input name="recruiter_name" autoComplete="name" placeholder="Enter your name" readOnly={sending} required />
              </label>
            </div>
            <label>
              Email address
              <input type="email" name="recruiter_email" autoComplete="email" placeholder="recruiter@company.com" readOnly={sending} required />
            </label>
            <label>
              Quest / Opportunity details
              <textarea name="opportunity_details" rows={3} placeholder="Describe the opportunity..." readOnly={sending} required />
            </label>
            <div className="card-bar -mx-4 grid gap-3 border-t px-4 pt-5 sm:-mx-7 sm:px-7">
              <div className="grid grid-cols-[2fr_3fr] gap-2 text-xs font-medium min-[370px]:text-sm sm:grid-cols-2 sm:gap-4 sm:text-base">
                <button type="button" className="profile-link" onClick={close}>Cancel</button>
                <button type="submit" disabled={sending} className="profile-link disabled:opacity-60">
                  {sending ? "Sending..." : "Send invitation"}
                </button>
              </div>
              <p ref={feedback} role="status" className="profile-subtitle text-center text-xs empty:sr-only">
                {sending && <span className="sr-only">Sending...</span>}
                {status === "sent" && "Invitation sent successfully!"}
                {status === "error" && "Could not send the invitation. Please try again."}
              </p>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
