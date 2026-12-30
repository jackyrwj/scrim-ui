"use client";
// Independent implementation of the publicly interactive Support Composer sample.
// This is not the paid Kokonut UI Pro source. Submissions stay in local UI state.
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  LoaderCircle,
  Paperclip,
  X,
} from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
type Attachment = { id: string; name: string; url: string };
const articles = [
  {
    id: "password",
    title: "Reset your password",
    time: "1 min",
    terms: ["password", "reset", "login", "sign in", "密码", "登录"],
  },
  {
    id: "billing",
    title: "Read and download invoices",
    time: "3 min",
    terms: ["bill", "invoice", "payment", "charge", "发票", "付款"],
  },
  {
    id: "team",
    title: "Invite teammates to a workspace",
    time: "2 min",
    terms: ["team", "invite", "member", "workspace", "团队", "邀请"],
  },
];
export default function SupportComposer() {
  const id = useId();
  const reduced = useMotionPreference();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState("Bug");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [hideArticles, setHideArticles] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">(
    "editing",
  );
  const [error, setError] = useState("");
  const [system, setSystem] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const focusRequested = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urls = useRef(new Set<string>());
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      for (const url of urls.current) URL.revokeObjectURL(url);
    },
    [],
  );
  const query = `${subject} ${message}`.trim().toLowerCase();
  const matches = useMemo(
    () => articles.filter((a) => a.terms.some((term) => query.includes(term))),
    [query],
  );
  const suggestions = matches.length ? matches : articles;
  const transition = { duration: reduced ? 0 : 0.25, ease: "easeOut" as const };
  const attach = (files: FileList | File[]) => {
    const next: Attachment[] = [];
    let rejected = false;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
        rejected = true;
        continue;
      }
      const url = URL.createObjectURL(file);
      urls.current.add(url);
      next.push({ id: crypto.randomUUID(), name: file.name, url });
    }
    setAttachments((old) => [...old, ...next]);
    setError(rejected ? "Choose an image smaller than 5 MB." : "");
  };
  const remove = (file: Attachment) => {
    URL.revokeObjectURL(file.url);
    urls.current.delete(file.url);
    setAttachments((old) => old.filter((a) => a.id !== file.id));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim() || status !== "editing") return;
    setStatus("sending");
    timer.current = setTimeout(() => {
      setStatus("sent");
      timer.current = null;
    }, 900);
  };
  const restart = () => {
    for (const file of attachments) URL.revokeObjectURL(file.url);
    urls.current.clear();
    setAttachments([]);
    setStatus("editing");
    setSubject("");
    setMessage("");
    setHideArticles(false);
    focusRequested.current = true;
  };
  const paste = (event: ClipboardEvent) => {
    if (event.clipboardData.files.length) {
      event.preventDefault();
      attach(event.clipboardData.files);
    }
  };
  const drop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    attach(event.dataTransfer.files);
  };
  return (
    <motion.section
      layout={!reduced}
      transition={transition}
      aria-label="Contact support"
      className="w-full max-w-[480px] rounded-[26px] bg-neutral-100 p-1 font-sans text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
    >
      <div className="flex min-h-10 items-center gap-2 px-3 py-2 text-[11px]">
        <div className="flex shrink-0 -space-x-2" aria-label="Support team">
          <span className="flex size-6 items-center justify-center rounded-full border-2 border-neutral-100 bg-neutral-200 text-[8px] dark:border-neutral-900 dark:bg-neutral-700">
            MC
          </span>
          <span className="flex size-6 items-center justify-center rounded-full border-2 border-neutral-100 bg-neutral-300 text-[8px] dark:border-neutral-900 dark:bg-neutral-600">
            TL
          </span>
          <span className="flex size-6 items-center justify-center rounded-full border-2 border-neutral-100 bg-neutral-200 text-[8px] dark:border-neutral-900 dark:bg-neutral-700">
            PS
          </span>
        </div>
        <h3 className="min-w-0 flex-1 truncate font-normal">
          <span className="font-medium">Support</span>
          <span className="text-neutral-500"> · Usually replies in 2h</span>
        </h3>
        <button
          type="button"
          onClick={() => setSystem((v) => !v)}
          aria-expanded={system}
          className="flex shrink-0 items-center gap-1.5 text-[10px] text-neutral-500"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          <span className="hidden sm:inline">All systems normal</span>
          <ArrowUpRight size={10} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {system && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={transition}
            className="overflow-hidden px-4 pb-3 text-[10px] text-emerald-600"
          >
            All services are operational. Demo status.
          </motion.p>
        )}
      </AnimatePresence>
      <AnimatePresence initial={false} mode="wait">
        {status === "sent" ? (
          <motion.div
            key="ticket"
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="rounded-[22px] border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
          >
            <div className="flex items-center gap-2 text-xs text-emerald-600">
              <Check size={15} />
              Request received
              <span className="ml-auto font-mono text-[9px] text-neutral-400">
                LOCAL-001
              </span>
            </div>
            <h4 className="mt-5 font-medium text-sm">{subject}</h4>
            <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-500">
              {message}
            </p>
            <span className="mt-4 inline-block rounded-full bg-neutral-100 px-2 py-1 text-[10px] dark:bg-neutral-800">
              {topic}
            </span>
            <p className="mt-4 text-[10px] text-neutral-400" role="status">
              Local demo · no request was sent.
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-5 flex items-center gap-1.5 text-xs"
            >
              <ArrowLeft size={12} />
              New request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="composer"
            ref={formRef}
            onAnimationComplete={() => { if(focusRequested.current){ subjectRef.current?.focus(); focusRequested.current=false; } }}
            onSubmit={submit}
            onPaste={paste}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                formRef.current?.requestSubmit();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                setDragging(false);
            }}
            onDrop={drop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: reduced ? 1 : 0.98 }}
            transition={transition}
            className={`relative rounded-[22px] border bg-white p-4 shadow-[0_2px_8px_#00000005] dark:bg-neutral-950 ${dragging ? "border-emerald-500 ring-2 ring-emerald-200" : "border-neutral-300/70 dark:border-neutral-700"}`}
          >
            <label className="sr-only" htmlFor={`${id}-subject`}>
              Subject
            </label>
            <input
              ref={subjectRef}
              id={`${id}-subject`}
              name="subject"
              autoComplete="off"
              required
              maxLength={160}
              value={subject}
              disabled={status === "sending"}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full border-0 bg-transparent p-0 text-sm outline-none placeholder:text-neutral-400"
            />
            <label className="sr-only" htmlFor={`${id}-message`}>
              Message
            </label>
            <textarea
              id={`${id}-message`}
              name="message"
              required
              maxLength={5000}
              value={message}
              disabled={status === "sending"}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What happened, and what did you expect instead?"
              className="mt-3 min-h-[66px] w-full resize-y border-0 bg-transparent p-0 text-xs leading-relaxed outline-none placeholder:text-neutral-400"
            />
            <AnimatePresence initial={false}>
              {attachments.length > 0 && (
                <motion.div
                  layout={!reduced}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={transition}
                  className="flex flex-wrap gap-2 overflow-hidden pb-3"
                >
                  {attachments.map((file) => (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, scale: reduced ? 1 : 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reduced ? 1 : 0.85 }}
                      transition={transition}
                      className="relative"
                    >
                      <img
                        src={file.url}
                        alt={file.name}
                        className="size-14 rounded-lg border border-neutral-200 object-cover"
                      />
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => remove(file)}
                        className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-neutral-800 text-white"
                      >
                        <X size={11} />
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-2 flex items-center gap-4">
              <label className="relative flex items-center gap-1 text-xs">
                <span className="text-neutral-400">Topic</span>
                <select
                  aria-label="Topic"
                  value={topic}
                  disabled={status === "sending"}
                  onChange={(e) => setTopic(e.target.value)}
                  className="appearance-none border-0 bg-transparent py-2 pr-4 outline-none"
                >
                  {["Bug", "Billing", "Account", "Feedback", "Other"].map(
                    (t) => (
                      <option key={t}>{t}</option>
                    ),
                  )}
                </select>
                <ChevronDown
                  size={10}
                  className="pointer-events-none absolute right-0"
                />
              </label>
              <input
                ref={fileRef}
                aria-label="Attach images"
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => {
                  if (e.target.files) attach(e.target.files);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={status === "sending"}
                className="flex items-center gap-1.5 py-2 text-xs"
              >
                <Paperclip size={14} />
                Attach
              </button>
              <button
                type="submit"
                aria-label="Send request"
                title="Send request (⌘↵)"
                disabled={
                  !subject.trim() || !message.trim() || status === "sending"
                }
                className="ml-auto flex size-8 items-center justify-center rounded-full bg-neutral-800 text-white transition-[background-color,opacity] disabled:bg-neutral-100 disabled:text-neutral-400 dark:bg-neutral-100 dark:text-neutral-900 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-600"
              >
                {status === "sending" ? (
                  <motion.span
                    animate={reduced ? {} : { rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <LoaderCircle size={14} />
                  </motion.span>
                ) : (
                  <ArrowUp size={15} />
                )}
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-2 text-[10px] text-red-600">
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {status === "editing" && !hideArticles && (
          <motion.div
            layout={!reduced}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={transition}
            className="overflow-hidden px-3"
          >
            <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-500">
              <h4>
                {matches.length ? "These might help" : "Popular articles"}
              </h4>
              <button
                aria-label="Hide articles"
                type="button"
                onClick={() => setHideArticles(true)}
                className="p-1"
              >
                <X size={12} />
              </button>
            </div>
            <motion.ul layout={!reduced} className="my-1 list-none p-0">
              <AnimatePresence initial={false} mode="popLayout">
                {suggestions.map((article) => (
                  <motion.li
                    key={article.id}
                    layout={!reduced}
                    initial={{ opacity: 0, y: reduced ? 0 : 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={transition}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSubject(article.title);
                        setMessage(
                          `I need help with ${article.title.toLowerCase()}.`,
                        );
                        subjectRef.current?.focus();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg py-2 text-left text-xs hover:bg-neutral-200/50 dark:hover:bg-neutral-800"
                    >
                      <FileText
                        size={13}
                        className="shrink-0 text-neutral-400"
                      />
                      <span>{article.title}</span>
                      <span className="ml-auto shrink-0 pr-3 text-[10px] text-neutral-400">
                        {article.time}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex min-h-8 items-center justify-between px-3 py-2 text-[10px] text-neutral-500">
        <span>
          {status === "sent"
            ? "Your ticket is ready."
            : "⌘↵ to send · Paste or drop screenshots"}
        </span>
        {hideArticles && status === "editing" && (
          <button type="button" onClick={() => setHideArticles(false)}>
            Show help
          </button>
        )}
      </div>
    </motion.section>
  );
}
