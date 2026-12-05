import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import teamData from "./generated/team.json";
import { PasscodeError, getPasscode, postJson, setPasscode, streamPost, type StreamResult } from "./api";
import type { Agent, AgentMessage, ChatItem, Reply, TeamTurn } from "./types";

const AGENTS = teamData.agents as Agent[];
const BY_ID = Object.fromEntries(AGENTS.map((a) => [a.id, a])) as Record<string, Agent>;
const TEAM = "team";
const STORAGE_KEY = "experts21.conversations.v1";
const SELECTED_KEY = "experts21.selected";

const TEAM_EXAMPLES = [
  "Should we open our first café in Little River or Brickell, and roughly how much would we need to raise for each?",
  "Design a launch menu around specialty cafecito, colada and cortadito plus iced signatures, priced against nearby competitors.",
  "We have $120K of our own money. Is that enough for a mid-case café with an SBA loan? Give a go/no-go with conditions.",
];

type Conversations = Record<string, ChatItem[]>;

function loadConversations(): Conversations {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as Conversations;
    // Anything still "in progress" from a previous visit was interrupted.
    for (const items of Object.values(data)) {
      for (const it of items) {
        if (it.kind === "agent" && (it.status === "streaming" || it.status === "waiting")) it.status = "cut";
        if (it.kind === "team" && it.stage !== "done" && it.stage !== "error") {
          it.stage = "error";
          it.error = "Interrupted (the page was closed or reloaded).";
        }
      }
    }
    return data;
  } catch {
    return {};
  }
}

const MODEL_LABEL: Record<string, string> = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };

function ModelBadge({ model }: { model: string }) {
  return <span className={`badge badge-${model}`}>{MODEL_LABEL[model] ?? model}</span>;
}

function Markdown({ text }: { text: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
    </div>
  );
}

function StatusNote({ reply }: { reply: Reply }) {
  return (
    <>
      {reply.fallback && <div className="note">Refusal fallback used: {reply.fallback}.</div>}
      {reply.status === "cut" && <div className="note warn">{reply.error ?? "The answer was cut off."}</div>}
      {reply.status === "error" && <div className="note error">{reply.error ?? "Something went wrong."}</div>}
    </>
  );
}

function Thinking({ label }: { label: string }) {
  return (
    <div className="thinking">
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      {label}
    </div>
  );
}

function Sidebar({
  selected,
  onSelect,
  open,
}: {
  selected: string;
  onSelect: (id: string) => void;
  open: boolean;
}) {
  const groups = useMemo(() => {
    const map = new Map<string, Agent[]>();
    for (const a of AGENTS) map.set(a.group, [...(map.get(a.group) ?? []), a]);
    return [...map.entries()];
  }, []);
  const marisol = BY_ID["expert-orchestrator"];

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <img src="/favicon.svg" alt="" width={28} height={28} />
        <div>
          <strong>Experts21</strong>
          <span>Miami specialty coffee shop team</span>
        </div>
      </div>

      <button className={`team-button ${selected === TEAM ? "active" : ""}`} onClick={() => onSelect(TEAM)}>
        <span className="team-title">Ask the whole team</span>
        <span className="team-sub">
          {marisol?.firstName ?? "The orchestrator"} picks the experts, runs them in parallel and merges one answer
        </span>
      </button>

      <nav className="agent-list" aria-label="Experts">
        {groups.map(([group, agents]) => (
          <section key={group}>
            <h3>{group}</h3>
            {agents.map((a) => (
              <button
                key={a.id}
                className={`agent-item ${selected === a.id ? "active" : ""}`}
                onClick={() => onSelect(a.id)}
                title={`${a.description}\n\nWorking style: ${a.style}`}
              >
                <span className="avatar" aria-hidden>
                  {a.firstName[0]}
                </span>
                <span className="agent-text">
                  <span className="agent-line">
                    <strong>{a.firstName}</strong>
                    <ModelBadge model={a.model} />
                  </span>
                  <span className="agent-role">{a.role}</span>
                  <span className="agent-voice">{a.voice}</span>
                </span>
              </button>
            ))}
          </section>
        ))}
      </nav>
    </aside>
  );
}

function ChatHeader({ selected, onClear, canClear, onMenu }: { selected: string; onClear: () => void; canClear: boolean; onMenu: () => void }) {
  const a = BY_ID[selected];
  return (
    <header className="chat-header">
      <button className="menu-button" onClick={onMenu} aria-label="Show experts">
        ☰
      </button>
      {selected === TEAM ? (
        <div className="who">
          <h1>The whole team</h1>
          <p>
            Your question goes to {BY_ID["expert-orchestrator"]?.firstName ?? "the orchestrator"} (expert-orchestrator), who
            picks up to 5 experts, briefs them, runs them in parallel and returns one combined answer.
          </p>
        </div>
      ) : a ? (
        <div className="who">
          <h1>
            {a.firstName} <code>{a.id}</code> <ModelBadge model={a.model} />
          </h1>
          <p>
            <strong>{a.role}.</strong> {a.voice}
          </p>
          <p className="style">
            <em>Working style:</em> {a.style}
            {a.knowledgeFileCount > 0 && (
              <span className="kb">
                {" "}
                · reads {a.knowledgeFileCount} client document{a.knowledgeFileCount === 1 ? "" : "s"} from its knowledge folders
              </span>
            )}
          </p>
        </div>
      ) : null}
      <button className="ghost" onClick={onClear} disabled={!canClear}>
        New chat
      </button>
    </header>
  );
}

function TeamTurnView({ turn }: { turn: TeamTurn }) {
  const marisol = BY_ID["expert-orchestrator"];
  return (
    <div className="team-turn">
      {turn.stage === "planning" && <Thinking label={`${marisol?.firstName ?? "The orchestrator"} is choosing the experts…`} />}
      {turn.restatement && (
        <details className="plan" open={turn.stage !== "done"}>
          <summary>
            Plan: {turn.experts.map((e) => e.firstName).join(", ")}
          </summary>
          <p>{turn.restatement}</p>
          {turn.assumptions && turn.assumptions.length > 0 && (
            <>
              <h4>Assumptions</h4>
              <ul>
                {turn.assumptions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </>
          )}
        </details>
      )}
      {turn.experts.length > 0 && (
        <div className="expert-grid">
          {turn.experts.map((e) => (
            <details key={e.agent} className={`expert-card status-${e.status}`}>
              <summary>
                <span className="avatar small">{e.firstName[0]}</span>
                <strong>{e.firstName}</strong> <code>{e.agent}</code> <ModelBadge model={BY_ID[e.agent]?.model ?? ""} />
                <span className="state">
                  {e.status === "waiting" || (e.status === "streaming" && !e.text)
                    ? "thinking…"
                    : e.status === "streaming"
                      ? "writing…"
                      : e.status === "done"
                        ? "done"
                        : e.status === "cut"
                          ? "cut off"
                          : "failed"}
                </span>
              </summary>
              <div className="brief">
                <strong>Brief:</strong> {e.brief}
              </div>
              {e.text && <Markdown text={e.text} />}
              <StatusNote reply={e} />
            </details>
          ))}
        </div>
      )}
      {turn.stage === "synthesizing" && !turn.final?.text && (
        <Thinking label={`${marisol?.firstName ?? "The orchestrator"} is merging the answers…`} />
      )}
      {turn.final && (turn.final.text || turn.final.status !== "streaming") && (
        <div className="bubble agent final">
          <div className="bubble-head">
            <span className="avatar small">{marisol?.firstName[0] ?? "M"}</span>
            <strong>{marisol?.firstName ?? "Orchestrator"}</strong> <code>expert-orchestrator</code> · combined answer
          </div>
          {turn.final.text && <Markdown text={turn.final.text} />}
          <StatusNote reply={turn.final} />
        </div>
      )}
      {turn.stage === "error" && <div className="note error">{turn.error}</div>}
    </div>
  );
}

function AgentMessageView({ msg }: { msg: AgentMessage }) {
  const a = BY_ID[msg.agent];
  return (
    <div className="bubble agent">
      <div className="bubble-head">
        <span className="avatar small">{a?.firstName[0] ?? "?"}</span>
        <strong>{a?.firstName ?? msg.agent}</strong> <code>{msg.agent}</code>
      </div>
      {msg.text ? <Markdown text={msg.text} /> : msg.status === "streaming" || msg.status === "waiting" ? <Thinking label="thinking…" /> : null}
      <StatusNote reply={msg} />
    </div>
  );
}

function Welcome({ selected, onPick }: { selected: string; onPick: (q: string) => void }) {
  const a = BY_ID[selected];
  const examples =
    selected === TEAM
      ? TEAM_EXAMPLES
      : a
        ? [`What are the first three things you would do in your area for this café, ${a.firstName}?`]
        : [];
  return (
    <div className="welcome">
      <h2>{selected === TEAM ? "Ask the whole team a question" : `Ask ${a?.firstName ?? "this expert"} anything in their lane`}</h2>
      <p>
        {selected === TEAM
          ? "Best for questions that cut across areas: a site choice, an opening plan, a menu and price check, funding and go/no-go."
          : a?.description}
      </p>
      <div className="examples">
        {examples.map((q) => (
          <button key={q} onClick={() => onPick(q)}>
            {q}
          </button>
        ))}
      </div>
      <p className="fine">
        Answers are general guidance, not legal, tax, insurance or financial advice. Research is dated December 2026.
      </p>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState<string>(() => {
    const saved = localStorage.getItem(SELECTED_KEY);
    return saved && (saved === TEAM || BY_ID[saved]) ? saved : TEAM;
  });
  const [conversations, setConversations] = useState<Conversations>(loadConversations);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState<Record<string, boolean>>({});
  const [needPasscode, setNeedPasscode] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState(getPasscode());
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const items = conversations[selected] ?? [];
  const isBusy = !!busy[selected];

  useEffect(() => {
    // Save shortly after changes settle (not on every streamed token).
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
      } catch {
        /* storage full: keep going without saving */
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(SELECTED_KEY, selected);
  }, [selected]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [items]);

  const update = (key: string, fn: (items: ChatItem[]) => ChatItem[]) =>
    setConversations((prev) => ({ ...prev, [key]: fn(prev[key] ?? []) }));

  const updateAt = <T extends ChatItem>(key: string, index: number, fn: (item: T) => T) =>
    update(key, (list) => list.map((it, i) => (i === index ? fn(it as T) : it)));

  const fail = (err: unknown) => {
    if (err instanceof PasscodeError) setNeedPasscode(true);
    return err instanceof Error ? err.message : String(err);
  };

  async function askAgent(agentId: string, text: string) {
    const prior = conversations[agentId] ?? [];
    const messages = [...prior, { kind: "user", text } as ChatItem]
      .map((it) =>
        it.kind === "user"
          ? { role: "user", content: it.text }
          : it.kind === "agent" && it.text && it.status !== "error"
            ? { role: "assistant", content: it.text }
            : null,
      )
      .filter(Boolean);
    const index = prior.length + 1;
    update(agentId, (list) => [...list, { kind: "user", text }, { kind: "agent", agent: agentId, text: "", status: "streaming" }]);
    try {
      const result = await streamPost("/api/expert", { agent: agentId, messages }, (full) =>
        updateAt<AgentMessage>(agentId, index, (m) => ({ ...m, text: full })),
      );
      updateAt<AgentMessage>(agentId, index, (m) => ({ ...m, ...result }));
    } catch (err) {
      const message = fail(err);
      updateAt<AgentMessage>(agentId, index, (m) => ({ ...m, status: "error", error: message }));
    }
  }

  async function askTeam(question: string) {
    const prior = conversations[TEAM] ?? [];
    const history = prior
      .filter((it): it is TeamTurn => it.kind === "team" && it.stage === "done" && !!it.final?.text)
      .slice(-3)
      .map((t) => ({ question: t.question, answer: t.final!.text }));
    const index = prior.length;
    const patch = (fn: (t: TeamTurn) => TeamTurn) => updateAt<TeamTurn>(TEAM, index, fn);
    update(TEAM, (list) => [...list, { kind: "team", question, stage: "planning", experts: [] }]);

    try {
      const plan = await postJson<{ restatement: string; assumptions: string[]; experts: { agent: string; firstName: string; brief: string }[] }>(
        "/api/plan",
        { question, history },
      );
      patch((t) => ({
        ...t,
        stage: "experts",
        restatement: plan.restatement,
        assumptions: plan.assumptions,
        experts: plan.experts.map((e) => ({ ...e, text: "", status: "streaming" })),
      }));

      const results: StreamResult[] = await Promise.all(
        plan.experts.map((e, i) => {
          const patchExpert = (fn: (r: TeamTurn["experts"][number]) => TeamTurn["experts"][number]) =>
            patch((t) => ({ ...t, experts: t.experts.map((x, j) => (j === i ? fn(x) : x)) }));
          return streamPost("/api/expert", { mode: "team", agent: e.agent, question, brief: e.brief, history }, (full) =>
            patchExpert((x) => ({ ...x, text: full })),
          )
            .catch((err): StreamResult => ({ text: "", status: "error", error: fail(err) }))
            .then((r) => {
              patchExpert((x) => ({ ...x, ...r }));
              return r;
            });
        }),
      );

      if (results.every((r) => !r.text)) throw new Error("None of the experts could answer. " + (results[0]?.error ?? ""));

      patch((t) => ({ ...t, stage: "synthesizing", final: { agent: "expert-orchestrator", text: "", status: "streaming" } }));
      const final = await streamPost(
        "/api/synthesize",
        {
          question,
          history,
          restatement: plan.restatement,
          assumptions: plan.assumptions,
          answers: plan.experts.map((e, i) => ({ agent: e.agent, text: results[i].text })),
        },
        (full) => patch((t) => ({ ...t, final: { ...t.final!, text: full } })),
      );
      patch((t) => ({ ...t, stage: final.status === "error" && !final.text ? "error" : "done", error: final.error, final: { ...t.final!, ...final } }));
    } catch (err) {
      const message = fail(err);
      patch((t) => ({ ...t, stage: "error", error: message }));
    }
  }

  async function send(text: string) {
    const q = text.trim();
    if (!q || isBusy) return;
    const key = selected;
    setDraft("");
    setBusy((b) => ({ ...b, [key]: true }));
    try {
      if (key === TEAM) await askTeam(q);
      else await askAgent(key, q);
    } finally {
      setBusy((b) => ({ ...b, [key]: false }));
    }
  }

  return (
    <div className="app">
      <Sidebar
        selected={selected}
        open={menuOpen}
        onSelect={(id) => {
          setSelected(id);
          setMenuOpen(false);
        }}
      />
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}
      <main className="chat">
        <ChatHeader
          selected={selected}
          canClear={items.length > 0 && !isBusy}
          onClear={() => update(selected, () => [])}
          onMenu={() => setMenuOpen(true)}
        />

        {needPasscode && (
          <form
            className="passcode"
            onSubmit={(e) => {
              e.preventDefault();
              setPasscode(passcodeInput.trim());
              setNeedPasscode(false);
            }}
          >
            <span>This app is protected. Enter the passcode (the APP_PASSCODE set in Netlify), then send your question again.</span>
            <input type="password" value={passcodeInput} onChange={(e) => setPasscodeInput(e.target.value)} placeholder="Passcode" autoFocus />
            <button type="submit">Save</button>
          </form>
        )}

        <div className="messages">
          <div className="thread">
          {items.length === 0 ? (
            <Welcome selected={selected} onPick={(q) => setDraft(q)} />
          ) : (
            items.map((it, i) =>
              it.kind === "user" ? (
                <div key={i} className="bubble user">
                  {it.text}
                </div>
              ) : it.kind === "agent" ? (
                <AgentMessageView key={i} msg={it} />
              ) : (
                <div key={i} className="turn">
                  <div className="bubble user">{it.question}</div>
                  <TeamTurnView turn={it} />
                </div>
              ),
            )
          )}
          <div ref={bottomRef} />
          </div>
        </div>

        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(draft);
              }
            }}
            placeholder={
              selected === TEAM ? "Ask the whole team…" : `Message ${BY_ID[selected]?.firstName ?? "the expert"}…`
            }
            rows={3}
          />
          <button type="submit" disabled={isBusy || !draft.trim()}>
            {isBusy ? "Working…" : "Send"}
          </button>
        </form>
      </main>
    </div>
  );
}
