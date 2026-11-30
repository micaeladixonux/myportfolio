"use client";

/* eslint-disable @next/next/no-img-element -- Figma/Cascade raster assets rely on exact CSS-controlled dimensions in this interaction prototype. */

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useHandoff } from "./warm-handoff/use-handoff";
import { initialMessages, scenarios, type HandoffMessage } from "./warm-handoff/model";
import { HandoffControls, HandoffStatus, HandoffExtras, SharedContext, BringAuraBack } from "./warm-handoff/components";
import "./warm-handoff/handoff.css";
import { InlineButton } from "@picsart/design-system/components/InlineButton";
import { Button } from "@picsart/design-system/components/Button";
import { Select, SelectItem } from "@picsart/design-system/components/Select";
import { IconAddPhotoOutline } from "@picsart/design-system/foundation/icons/IconAddPhotoOutline";
import { IconAddComment } from "@picsart/design-system/foundation/icons/IconAddComment";
import { IconArrowLeft } from "@picsart/design-system/foundation/icons/IconArrowLeft";
import { IconBlankWrite } from "@picsart/design-system/foundation/icons/IconBlankWrite";
import { IconChat } from "@picsart/design-system/foundation/icons/IconChat";
import { IconChevronDown } from "@picsart/design-system/foundation/icons/IconChevronDown";
import { IconChevronRight } from "@picsart/design-system/foundation/icons/IconChevronRight";
import { IconClaudeSonnet } from "@picsart/design-system/foundation/icons/IconClaudeSonnet";
import { IconClock } from "@picsart/design-system/foundation/icons/IconClock";
import { IconCopy } from "@picsart/design-system/foundation/icons/IconCopy";
import { IconCrop } from "@picsart/design-system/foundation/icons/IconCrop";
import { IconCross } from "@picsart/design-system/foundation/icons/IconCross";
import { IconCursorHand } from "@picsart/design-system/foundation/icons/IconCursorHand";
import { IconCursorSelect } from "@picsart/design-system/foundation/icons/IconCursorSelect";
import { IconDislikeOutline } from "@picsart/design-system/foundation/icons/IconDislikeOutline";
import { IconDownload } from "@picsart/design-system/foundation/icons/IconDownload";
import { IconDelete } from "@picsart/design-system/foundation/icons/IconDelete";
import { IconFile } from "@picsart/design-system/foundation/icons/IconFile";
import { IconFilter } from "@picsart/design-system/foundation/icons/IconFilter";
import { IconFlashOn } from "@picsart/design-system/foundation/icons/IconFlashOn";
import { IconFolderAdd } from "@picsart/design-system/foundation/icons/IconFolderAdd";
import { IconImageOutline } from "@picsart/design-system/foundation/icons/IconImageOutline";
import { IconInfoOutline } from "@picsart/design-system/foundation/icons/IconInfoOutline";
import { IconLikeOutline } from "@picsart/design-system/foundation/icons/IconLikeOutline";
import { IconPlus } from "@picsart/design-system/foundation/icons/IconPlus";
import { IconPinOutline } from "@picsart/design-system/foundation/icons/IconPinOutline";
import { IconMoveToFolder } from "@picsart/design-system/foundation/icons/IconMoveToFolder";
import { IconNotificationOutline } from "@picsart/design-system/foundation/icons/IconNotificationOutline";
import { IconSearch } from "@picsart/design-system/foundation/icons/IconSearch";
import { IconSendOutline } from "@picsart/design-system/foundation/icons/IconSendOutline";
import { IconSettings } from "@picsart/design-system/foundation/icons/IconSettings";
import { IconStickerOutline } from "@picsart/design-system/foundation/icons/IconStickerOutline";
import { IconSorting } from "@picsart/design-system/foundation/icons/IconSorting";
import { IconText } from "@picsart/design-system/foundation/icons/IconText";
import { IconTick } from "@picsart/design-system/foundation/icons/IconTick";
import { IconTickCircleOutline } from "@picsart/design-system/foundation/icons/IconTickCircleOutline";
import { IconAccounts } from "@picsart/design-system/foundation/icons/IconAccounts";
import { IconCredit } from "@picsart/design-system/foundation/icons/IconCredit";
import { IconShareOutline } from "@picsart/design-system/foundation/icons/IconShareOutline";
import { IconUICollapse } from "@picsart/design-system/foundation/icons/IconUICollapse";
import { IconUpload } from "@picsart/design-system/foundation/icons/IconUpload";
import { IconVoiceover } from "@picsart/design-system/foundation/icons/IconVoiceover";
import { IconWriterLengthen } from "@picsart/design-system/foundation/icons/IconWriterLengthen";

type Workspace = "artefacts" | "assets" | "sidechat" | "history" | "closed";
type ArtefactView = "collection" | "detail";
type ChatContext = "current" | "fresh";
type PermissionMode = "always" | "balanced" | "autonomous";
type PlanStatus = "proposed" | "approved";
type HumanPermission = "approve" | "collaborate" | "comment";
type HumanCollaborator = { id: string; name: string; initials: string; permission: HumanPermission };
type QueueStatus = "queued" | "working" | "approval" | "blocked";
type QueueItem = { id: number; text: string; author: string; status: QueueStatus };
type ActivityEvent = { id: number; kind: "invite" | "permission" | "approval" | "queue" | "annotation" | "comment" | "branch"; actor: string; text: string; time: string };
type ChatMessage = HandoffMessage;
type FocusedChat = { agentId: string; context: ChatContext };
type ChatListItem = { name: string; agent: string; avatar?: string; icon?: "chat"; updated: number };

const A = "/work-previews/handoff/assets/";
const agents = [
  { id: "aura", name: "Aura", role: "Creative Mastermind", avatar: "aura.png" },
  { id: "mira", name: "Mira", role: "Brand Builder", avatar: "agent-mira.png" },
  { id: "riley", name: "Riley", role: "Listing Agent", avatar: "agent-riley.png" },
  { id: "saga", name: "Saga", role: "Storyteller", avatar: "saga.png" },
  { id: "zoe", name: "Zoe", role: "Social Media Manager", avatar: "zoe.png" },
];

const cascadeIcons = {
  "add-photo": IconAddPhotoOutline,
  reply: IconAddComment,
  back: IconArrowLeft,
  chat: IconChat,
  chevron: IconChevronDown,
  comment: IconChat,
  clock: IconClock,
  copy: IconCopy,
  crop: IconCrop,
  cross: IconCross,
  dislike: IconDislikeOutline,
  download: IconDownload,
  file: IconFile,
  flash: IconFlashOn,
  filter: IconFilter,
  fit: IconImageOutline,
  image: IconImageOutline,
  "folder-add": IconFolderAdd,
  like: IconLikeOutline,
  archive: IconMoveToFolder,
  pin: IconPinOutline,
  plus: IconPlus,
  search: IconSearch,
  send: IconSendOutline,
  settings: IconSettings,
  sorting: IconSorting,
  stickers: IconStickerOutline,
  text: IconText,
  tick: IconTick,
  upload: IconUpload,
  "writer-lengthen": IconWriterLengthen,
  write: IconBlankWrite,
} as const;

const Icon = ({ name }: { name: string; alt?: string }) => {
  const CascadeIcon = cascadeIcons[name as keyof typeof cascadeIcons] || IconImageOutline;
  return <CascadeIcon className="icon" aria-hidden="true" />;
};

const effortLabel = (effort: number) => effort >= 95 ? "Max" : effort >= 84 ? "Extra" : effort >= 60 ? "High" : effort >= 33 ? "Medium" : "Low";

const agentName = (id: string) => agents.find((item) => item.id === id)?.name ?? "Agent";

const agentReply = (id: string) => {
  if (id === "mira") return "I’ll focus on how this fits the brand and stays consistent across the campaign.";
  if (id === "riley") return "I’ll turn this into a clear, practical deliverable and keep the details organised.";
  return "I’ll shape the creative direction and make sure the idea stays clear.";
};

export function AgentPrototype({ variant = "v2", handoffDemo = false }: { variant?: "v2" | "v3" | "stage"; handoffDemo?: boolean }) {
  const redesigned = variant === "v3" || variant === "stage";
  const stageScope = variant === "stage";
  const [agentId, setAgentId] = useState("aura");
  const [workspace, setWorkspace] = useState<Workspace>("closed");
  const [lastWorkspace, setLastWorkspace] = useState<Exclude<Workspace, "closed">>("artefacts");
  const [activeNav, setActiveNav] = useState<Workspace | null>(null);
  const [navOpen, setNavOpen] = useState(true);
  const [agentMenu, setAgentMenu] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("alex@picsart.com");
  const [humanPermission, setHumanPermission] = useState<HumanPermission>("collaborate");
  const [collaborators, setCollaborators] = useState<HumanCollaborator[]>(handoffDemo ? [{ id: "alex@picsart.com", name: "Alex Morgan", initials: "AM", permission: "approve" }] : []);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [promptQueue, setPromptQueue] = useState<QueueItem[]>([]);
  const [activityEvents, setActivityEvents] = useState<ActivityEvent[]>([
    { id: 1, kind: "invite", actor: "You", text: "Created the Summer campaign chat", time: "Today, 09:42" },
    { id: 2, kind: "annotation", actor: "Aura", text: "Added Summer campaign visual.jpg", time: "Today, 09:48" },
  ]);
  const [participantManagerOpen, setParticipantManagerOpen] = useState(false);
  const [pausedParticipants, setPausedParticipants] = useState<string[]>([]);
  const [branchOpen, setBranchOpen] = useState(false);
  const [workspaceMenu, setWorkspaceMenu] = useState(false);
  const [artefacts, setArtefacts] = useState<string[]>(handoffDemo ? ["Summer campaign visual"] : []);
  const [artefactView, setArtefactView] = useState<ArtefactView>("collection");
  const [modelMenu, setModelMenu] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [chatName, setChatName] = useState("Summer campaign");
  const [chatNameDraft, setChatNameDraft] = useState("Summer campaign");
  const [editingChatName, setEditingChatName] = useState(false);
  const [participants, setParticipants] = useState<string[]>(["aura"]);
  const [addAgentOpen, setAddAgentOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(handoffDemo ? initialMessages() : [{ id: 1, role: "user", text: "I would like to get something done." }]);
  const [focusedChat, setFocusedChat] = useState<FocusedChat | null>(null);
  const [draft, setDraft] = useState<string>(handoffDemo ? scenarios.stay.prompt : "");
  const [liked, setLiked] = useState<"like" | "dislike" | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackDraft, setFeedbackDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [replyingTo, setReplyingTo] = useState<{ agent: string; text: string } | null>(null);
  const [planVisible, setPlanVisible] = useState(false);
  const [planStatus, setPlanStatus] = useState<PlanStatus>("proposed");
  const [agentWorkState, setAgentWorkState] = useState<"waiting" | "working" | "complete">("waiting");
  const [permissionMode, setPermissionMode] = useState<PermissionMode>("always");
  const [permissionMenu, setPermissionMenu] = useState(false);
  const [model, setModel] = useState("Fable 5");
  const [effort, setEffort] = useState(75);
  const [speed, setSpeed] = useState("Fast");
  const [toast, setToast] = useState("");
  const [archiveNotice, setArchiveNotice] = useState("");
  const [archivedView, setArchivedView] = useState(false);
  const [archivedChatItems, setArchivedChatItems] = useState<ChatListItem[]>([]);
  const [navTooltip, setNavTooltip] = useState<{ text: string; top: number; left: number } | null>(null);
  const [panelWidths, setPanelWidths] = useState<{ nav: number; chat: number } | null>(null);
  const [chatScrolled, setChatScrolled] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const messageId = useRef(handoffDemo ? 100000 : 2);
  const agent = agents.find((item) => item.id === agentId)!;
  const participantAgents = participants.map((id) => agents.find((item) => item.id === id)!).filter(Boolean);
  const SelectedModelIcon = () => model === "Fable 5" ? <IconClaudeSonnet aria-hidden="true" /> : <img src={`${A}model-gpt.svg`} alt="" />;
  const permissionLabel = permissionMode === "always" ? "Always ask" : permissionMode === "balanced" ? "Balanced" : "Full autonomy";

  useEffect(() => {
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, []);

  useEffect(() => {
    const compactLayout = window.matchMedia("(max-width: 900px)");
    const adaptPanels = (matches: boolean) => {
      if (!matches) return;
      setPanelWidths(null);
      setNavOpen(false);
      setWorkspace((current) => {
        if (current !== "closed") setLastWorkspace(current);
        return "closed";
      });
      setWorkspaceMenu(false);
    };
    adaptPanels(compactLayout.matches);
    const handleChange = (event: MediaQueryListEvent) => adaptPanels(event.matches);
    compactLayout.addEventListener("change", handleChange);
    const resetWidths = () => setPanelWidths(null);
    window.addEventListener("resize", resetWidths);
    return () => {
      compactLayout.removeEventListener("change", handleChange);
      window.removeEventListener("resize", resetWidths);
    };
  }, []);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const recordActivity = (kind: ActivityEvent["kind"], actor: string, text: string) => {
    setActivityEvents((items) => [...items, { id: Date.now() + items.length, kind, actor, text, time: "Just now" }]);
  };

  const confirmArchive = (chat: ChatListItem) => {
    setArchivedChatItems((items) => items.some((item) => item.name === chat.name) ? items : [...items, chat]);
    setArchiveNotice(chat.name);
  };

  const restoreArchivedChat = (chatName: string) => {
    setArchivedChatItems((items) => items.filter((item) => item.name !== chatName));
    notify(`${chatName} restored`);
  };

  const handoff = useHandoff({ enabled: handoffDemo, setMessages, setParticipants, setAgentId, setPausedParticipants, setDraft, record: (actor, text) => recordActivity("invite", actor, text) });
  const handoffEnd = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!handoffDemo) return;
    handoffEnd.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "end" });
  }, [handoffDemo, messages.length, handoff.state.phase]);
  useEffect(() => {
    if (!handoffDemo || handoff.state.phase !== "complete") return;
    setPromptQueue(items => {
      if (!items.length) return items;
      return items.map(item => ({ ...item, status: "approval" }));
    });
  }, [handoffDemo, handoff.state.phase]);
  const sendHandoffFollowup = (text: string) => {
    const addressed = participants.filter(id => new RegExp(`@${id}\\b`, "i").test(text));
    const targets = (addressed.length ? addressed : [agentId]).filter(id => !pausedParticipants.includes(id));
    setMessages(items => [...items, { id: messageId.current++, role: "user", text }, ...targets.map(id => ({ id: messageId.current++, role: "agent" as const, agentId: id, text: id === "aura" ? "I have the brief and the approved visual here. I can keep the next visual changes aligned with this direction." : id === "saga" ? "I’ll use that note to refine the story direction here, keeping Aura’s approved visual as the reference." : id === "zoe" ? "I’ll incorporate that into the posting plan here. I’ll keep the approved creative and wait for your review before scheduling anything." : agentReply(id) }))]);
    setDraft("");
    setReplyingTo(null);
    if (!targets.length) notify("That agent is paused. Resume them to get a reply.");
  };
  const resetHandoff = (scenario: "stay" | "leave") => {
    handoff.reset(scenario); setPromptQueue([]); setPlanVisible(false); setParticipantManagerOpen(false); setReplyingTo(null); setSettingsOpen(false); setWorkspace("closed");
    setActivityEvents([{ id: Date.now(), kind: "approval", actor: "Alex Morgan", text: "Approved the Summer campaign visual, version 2.", time: "Just now" }]);
  };

  const send = () => {
    if (!draft.trim()) { notify("Type a message first"); return; }
    const text = draft.trim();
    if (handoffDemo) {
      if (handoff.state.phase === "ready") { handoff.start(text); setDraft(""); return; }
      if (handoff.running) {
        setPromptQueue(items => [...items, { id: messageId.current++, text, author: "You", status: "queued" }]);
        setDraft(""); notify("Queued until the handoff is complete"); return;
      }
      sendHandoffFollowup(text); return;
    }
    if (redesigned && !stageScope && planVisible && planStatus === "proposed") {
      setMessages((items) => [...items, { id: messageId.current++, role: "user", text, authorName: "You" }]);
      setPromptQueue((items) => [...items, { id: messageId.current++, text, author: "You", status: "queued" }]);
      recordActivity("queue", "You", `Queued a prompt: ${text}`);
      setDraft("");
      setReplyingTo(null);
      notify("Prompt added to the queue");
      return;
    }
    const mentioned = participants.filter((id) => new RegExp(`@${id}\\b`, "i").test(text));
    const availableParticipants = participants.filter((id) => !pausedParticipants.includes(id));
    const recipients = mentioned.length > 0 ? mentioned : availableParticipants;
    const replies = recipients.map((id) => ({
      id: messageId.current++,
      role: "agent" as const,
      agentId: id,
      text: agentReply(id),
    }));
    setMessages((items) => [...items, { id: messageId.current++, role: "user", text, authorName: "You" }, ...replies]);
    if (redesigned) setPlanVisible(true);
    setDraft("");
    setReplyingTo(null);
    notify(mentioned.length > 0 ? `Message sent to ${recipients.map(agentName).join(" and ")}` : participants.length > 1 ? "Message sent to everyone" : "Message added to this prototype");
  };

  const chooseAgent = (id: string) => {
    setAgentId(id);
    setParticipants([id]);
    setAgentMenu(false);
    setAddAgentOpen(false);
    notify(`Now chatting with ${agents.find((item) => item.id === id)?.name}`);
  };

  const startNewChat = (id: string) => {
    if (handoffDemo) { resetHandoff(handoff.state.scenario); setNewChatOpen(false); return; }
    const nextAgent = agents.find((item) => item.id === id) ?? agents[0];
    setAgentId(id);
    setParticipants([id]);
    setPausedParticipants([]);
    setMessages([]);
    setPlanVisible(false);
    setPlanStatus("proposed");
    setPromptQueue([]);
    setCollaborators([]);
    setInviteOpen(false);
    setNotificationsOpen(false);
    setChatName(`New chat with ${nextAgent.name}`);
    setChatNameDraft(`New chat with ${nextAgent.name}`);
    setNewChatOpen(false);
    setAgentMenu(false);
    notify(`New chat started with ${nextAgent.name}`);
  };

  const inviteHuman = () => {
    const normalizedEmail = inviteEmail.trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes("@")) { notify("Enter a valid email address"); return; }
    if (collaborators.some((item) => item.id === normalizedEmail)) { notify("This person is already in the space"); return; }
    const localName = normalizedEmail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    const name = normalizedEmail === "alex@picsart.com" ? "Alex Morgan" : localName || "New collaborator";
    const initials = name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    const person: HumanCollaborator = { id: normalizedEmail, name, initials, permission: humanPermission };
    setCollaborators((items) => [...items, person]);
    setMessages((items) => [...items, {
      id: messageId.current++,
      role: "system",
      text: `${person.name} joined this chat.`,
      authorInitials: person.initials,
    }, {
      id: messageId.current++,
      role: "human",
      text: "I’m here — I can review the direction and add context while Aura works.",
      authorName: person.name,
      authorInitials: person.initials,
    }]);
    setInviteEmail("");
    setNotificationsOpen(false);
    recordActivity("invite", "You", `Invited ${person.name} as ${humanPermissionOptions.find((option) => option.id === person.permission)?.title}`);
    notify(`${person.name} invited`);
  };

  const removeHuman = (id: string) => {
    const person = collaborators.find((item) => item.id === id);
    if (!person) return;
    setCollaborators((items) => items.filter((item) => item.id !== id));
    setMessages((items) => [...items, { id: messageId.current++, role: "system", text: `${person.name} left this chat.`, authorInitials: person.initials }]);
    recordActivity("permission", "You", `Removed ${person.name} from this chat`);
    notify(`${person.name} removed from the space`);
  };

  const updateHumanPermission = (id: string, permission: HumanPermission) => {
    const person = collaborators.find((item) => item.id === id);
    setCollaborators((items) => items.map((item) => item.id === id ? { ...item, permission } : item));
    if (person) {
      const permissionTitle = humanPermissionOptions.find((option) => option.id === permission)?.title ?? permission;
      recordActivity("permission", "You", `Changed ${person.name} to ${permissionTitle}`);
      notify(`${person.name} can now ${permission === "approve" ? "approve and collaborate" : permission}`);
    }
  };

  const addAgent = (id: string) => {
    if (handoffDemo && handoff.running) { notify("The handoff is in progress. You can manage agents when it finishes."); return; }
    if (participants.includes(id)) return;
    setParticipants((items) => [...items, id]);
    setMessages((items) => [...items, {
      id: messageId.current++,
      role: "system",
      text: `${agentName(id)} joined this chat and can access its messages and project files.`,
      agentId: id,
    }, {
      id: messageId.current++,
      role: "agent",
      agentId: id,
      text: `I’m here. Mention @${id} when you want my specific input, or message everyone together.`,
    }]);
    setAddAgentOpen(false);
    setSettingsOpen(false);
    notify(`${agentName(id)} added to this chat`);
  };

  const removeAgent = (id: string) => {
    if (participants.length === 1) { notify("A chat needs at least one agent"); return; }
    const remaining = participants.filter((item) => item !== id);
    setParticipants(remaining);
    setPausedParticipants((items) => items.filter((item) => item !== id));
    if (agentId === id) setAgentId(remaining[0]);
    setMessages((items) => [...items, { id: messageId.current++, role: "system", text: `${agentName(id)} left this chat.`, agentId: id }]);
    notify(`${agentName(id)} removed from this chat`);
  };

  const toggleAgentPause = (id: string) => {
    const paused = pausedParticipants.includes(id);
    setPausedParticipants((items) => paused ? items.filter((item) => item !== id) : [...items, id]);
    notify(`${agentName(id)} ${paused ? "can participate again" : "will stay quiet until resumed"}`);
  };

  const createBranch = () => {
    setBranchOpen(false);
    setFocusedChat({ agentId, context: "current" });
    setWorkspace("sidechat");
    setLastWorkspace("sidechat");
    recordActivity("branch", "You", `Started a private branch with ${agentName(agentId)}`);
    notify("Private branch created");
  };

  const addFileAnnotationPrompt = (text: string) => {
    setPromptQueue((items) => [...items, { id: messageId.current++, text, author: "You", status: agentWorkState === "working" ? "queued" : "approval" }]);
    recordActivity("annotation", "You", `Asked Aura to change a selected image region: ${text}`);
    notify("Annotation sent to Aura and added to the queue");
  };

  const startReply = (replyAgent: string, text: string) => {
    setReplyingTo({ agent: replyAgent, text });
    requestAnimationFrame(() => composerInputRef.current?.focus());
  };

  const mentionParticipant = (name: string) => {
    setDraft((current) => `${current}${current && !current.endsWith(" ") ? " " : ""}@${name} `);
    requestAnimationFrame(() => composerInputRef.current?.focus());
  };

  const startFocusedChat = (next: FocusedChat) => {
    setFocusedChat(next);
    setWorkspace("sidechat");
    setLastWorkspace("sidechat");
    setActiveNav("sidechat");
    setWorkspaceMenu(false);
    notify(`Focused chat started with ${agentName(next.agentId)}`);
  };

  const saveChatName = () => {
    const nextName = chatNameDraft.trim() || "Untitled chat";
    setChatName(nextName);
    setChatNameDraft(nextName);
    setEditingChatName(false);
    notify("Chat name updated");
  };

  const showNavTooltip = (element: HTMLElement, text: string) => {
    const bounds = element.getBoundingClientRect();
    setNavTooltip({ text, top: bounds.top + bounds.height / 2, left: bounds.right + 10 });
  };

  const openWorkspace = (next: Workspace) => {
    setWorkspace(next);
    if (next !== "closed") setLastWorkspace(next);
    setActiveNav(next);
    setWorkspaceMenu(false);
  };

  const addArtefact = () => {
    setArtefacts((items) => [...items, `Summer campaign visual ${items.length + 1}`]);
    setArtefactView("collection");
    setWorkspace("artefacts");
    setLastWorkspace("artefacts");
    setActiveNav("artefacts");
    setWorkspaceMenu(false);
    notify("Artefact added");
  };

  const openArtefactDetail = () => {
    setArtefactView("detail");
    setWorkspace("artefacts");
    setLastWorkspace("artefacts");
    setActiveNav("artefacts");
    setWorkspaceMenu(false);
  };

  const toggleRightPanel = () => {
    if (workspace === "closed") {
      setWorkspace(lastWorkspace);
      notify("Workspace expanded");
    } else {
      const frame = frameRef.current;
      const nav = frame?.querySelector<HTMLElement>(navOpen ? ".full-nav" : ".rail");
      const chat = frame?.querySelector<HTMLElement>(".chat-pane");
      if (nav && chat && window.innerWidth > 900) {
        setPanelWidths({
          nav: navOpen ? nav.getBoundingClientRect().width : (panelWidths?.nav ?? 220),
          chat: chat.getBoundingClientRect().width,
        });
      }
      setLastWorkspace(workspace);
      setWorkspace("closed");
      setWorkspaceMenu(false);
      notify("Workspace collapsed");
    }
  };

  const toggleNavigation = () => {
    if (window.innerWidth <= 900) {
      setNavOpen((open) => !open);
      return;
    }
    const frame = frameRef.current;
    const nav = frame?.querySelector<HTMLElement>(navOpen ? ".full-nav" : ".rail");
    const chat = frame?.querySelector<HTMLElement>(".chat-pane");
    if (nav && chat) {
      const currentNavWidth = nav.getBoundingClientRect().width;
      const currentChatWidth = chat.getBoundingClientRect().width;
      const expandedNavWidth = navOpen ? currentNavWidth : (panelWidths?.nav ?? 220);
      const widthDelta = expandedNavWidth - 72;
      setPanelWidths({
        nav: expandedNavWidth,
        chat: navOpen ? currentChatWidth + widthDelta : Math.max(340, currentChatWidth - widthDelta),
      });
    }
    setNavOpen((open) => !open);
  };

  const resizePanelBy = (target: "nav" | "chat", delta: number) => {
    const frame = frameRef.current;
    const nav = frame?.querySelector<HTMLElement>(navOpen ? ".full-nav" : ".rail");
    const chat = frame?.querySelector<HTMLElement>(".chat-pane");
    const workspacePanel = frame?.querySelector<HTMLElement>(".workspace-pane");
    if (!frame || !nav || !chat || window.innerWidth <= 900 || (target === "nav" && !navOpen)) return;
    const navWidth = nav.getBoundingClientRect().width;
    const chatWidth = chat.getBoundingClientRect().width;
    const workspaceWidth = workspacePanel?.getBoundingClientRect().width ?? 0;
    const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));
    if (target === "nav") {
      const nextNav = clamp(navWidth + delta, 190, Math.min(420, navWidth + chatWidth - 340));
      setPanelWidths({ nav: nextNav, chat: chatWidth - (nextNav - navWidth) });
    } else if (workspacePanel) {
      setPanelWidths({ nav: navWidth, chat: clamp(chatWidth + delta, 340, chatWidth + workspaceWidth - 390) });
    }
  };

  const startPanelResize = (target: "nav" | "chat", event: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth <= 900 || (target === "nav" && !navOpen)) return;
    event.preventDefault();
    const startX = event.clientX;
    const frame = frameRef.current;
    const nav = frame?.querySelector<HTMLElement>(navOpen ? ".full-nav" : ".rail");
    const chat = frame?.querySelector<HTMLElement>(".chat-pane");
    const workspacePanel = frame?.querySelector<HTMLElement>(".workspace-pane");
    if (!nav || !chat || (target === "chat" && !workspacePanel)) return;
    const startNav = nav.getBoundingClientRect().width;
    const startChat = chat.getBoundingClientRect().width;
    const startWorkspace = workspacePanel?.getBoundingClientRect().width ?? 0;
    const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));
    document.body.classList.add("is-panel-resizing", target === "nav" ? "resizing-nav" : "resizing-workspace");
    const handleMove = (moveEvent: PointerEvent) => {
      const delta = moveEvent.clientX - startX;
      if (target === "nav") {
        const nextNav = clamp(startNav + delta, 190, Math.min(420, startNav + startChat - 340));
        setPanelWidths({ nav: nextNav, chat: startChat - (nextNav - startNav) });
      } else {
        setPanelWidths({ nav: startNav, chat: clamp(startChat + delta, 340, startChat + startWorkspace - 390) });
      }
    };
    const handleEnd = () => {
      document.body.classList.remove("is-panel-resizing", "resizing-nav", "resizing-workspace");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleEnd);
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleEnd, { once: true });
  };

  const frameStyle = panelWidths ? {
    "--nav-panel-width": `${panelWidths.nav}px`,
    "--chat-panel-width": `${panelWidths.chat}px`,
  } as React.CSSProperties : undefined;

  if (redesigned && !stageScope && archivedView) {
    return <ArchivedChatsView chats={archivedChatItems} back={() => setArchivedView(false)} restore={restoreArchivedChat} />;
  }

  return (
    <main className={`prototype persistent ${handoffDemo ? "handoff-demo" : ""} ${redesigned ? "concept-v3" : ""} ${stageScope ? "stage-scope" : ""} ${navOpen ? "nav-open" : "nav-closed"} ${workspace === "closed" ? "workspace-closed" : ""}`}>
      {handoffDemo && <HandoffControls state={handoff.state} reset={resetHandoff} failNext={handoff.failNext} />}
      {!redesigned && <header className="global-header">
        <div className="brand-logo" role="img" aria-label="Picsart"><img src={`${A}top-banner.svg`} alt="" /></div>
        <div className="global-actions"><button aria-label="Search" onClick={() => notify("Search opened")}><Icon name="search" /></button><img className="profile" src={`${A}profile.png`} alt="Profile" /></div>
      </header>}

      <div className="app-frame" ref={frameRef} style={frameStyle}>
        {navOpen ? (
          <aside className="full-nav" aria-label="Agent and chat navigation">
            {redesigned && <div className="sidebar-brand"><img src={`${A}picsart-logo.svg`} alt="Picsart" /><div className="sidebar-brand-actions">{!stageScope && <button className={`notification-trigger ${notificationsOpen ? "selected" : ""}`} aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen(!notificationsOpen)}><IconNotificationOutline />{(collaborators.length > 0 || agentWorkState !== "complete") && <span className="notification-dot" />}</button>}<button className="collapse" aria-label="Collapse navigation" onClick={toggleNavigation}><IconUICollapse /></button></div>{!stageScope && notificationsOpen && <div className="notifications-menu" role="dialog" aria-label="Notifications"><strong>Notifications</strong>{collaborators.length > 0 && <button><span className="human-avatar small">{collaborators[collaborators.length - 1].initials}</span><span><b>{collaborators[collaborators.length - 1].name} joined</b><small>{humanPermissionOptions.find((option) => option.id === collaborators[collaborators.length - 1].permission)?.title}</small></span></button>}<button className={agentWorkState === "working" ? "agent-working-notification" : ""}><span className="notification-agent-avatar"><img src={`${A}${handoffDemo ? agent.avatar : "aura.png"}`} alt="" />{agentWorkState === "working" && <i />}</span><span><b>{handoffDemo ? (handoff.running ? `${agent.name} is working` : handoff.state.phase === "complete" ? `${agent.name} shared a draft` : "Summer campaign") : agentWorkState === "working" ? "Aura is working" : agentWorkState === "complete" ? "Aura finished the work" : "Aura is waiting"}</b><small>{handoffDemo ? (handoff.state.phase === "complete" ? "Review the next step in this chat" : "The brief and approved visual are ready") : agentWorkState === "working" ? "Creating the Summer campaign visual" : agentWorkState === "complete" ? "Review the completed file" : "Review the proposed plan"}</small></span></button></div>}</div>}
            {!redesigned && <div className="nav-top"><button className="new-chat" onClick={() => notify("New chat started")}><span><IconPlus /></span>New chat</button><button className="collapse" aria-label="Collapse navigation" onClick={toggleNavigation}><IconUICollapse /></button></div>}
            {!redesigned && <><p className="section-label">Switch agent</p>
              <button className="nav-agent" onClick={() => setAgentMenu(!agentMenu)} aria-expanded={agentMenu}>
                <img src={`${A}${agent.avatar}`} alt="" /><span><strong>{agent.name}</strong><small>{agent.role}</small></span><Icon name="chevron" />
              </button>
              {agentMenu && <AgentMenu current={agentId} choose={chooseAgent} redesigned={redesigned} />}
            </>}
            <nav className="workspace-links">
              {redesigned && <div className="new-chat-slot"><button className="new-chat workspace-new-chat" onClick={() => stageScope ? startNewChat(agentId) : setNewChatOpen(!newChatOpen)} aria-expanded={!stageScope && newChatOpen}><span><IconPlus /></span>New chat</button>{!stageScope && newChatOpen && <NewChatMenu start={startNewChat} close={() => setNewChatOpen(false)} />}</div>}
              {!redesigned && <button className={activeNav === "artefacts" ? "active" : ""} aria-label="Artefacts" aria-describedby={navTooltip?.text === "Files created" ? "navigation-tooltip" : undefined} onMouseEnter={(event) => showNavTooltip(event.currentTarget, "Files created")} onMouseLeave={() => setNavTooltip(null)} onFocus={(event) => showNavTooltip(event.currentTarget, "Files created")} onBlur={() => setNavTooltip(null)} onClick={() => openWorkspace("artefacts")}><Icon name="file" />Artefacts</button>}
              <button className={activeNav === "assets" ? "active" : ""} aria-label={redesigned ? "Reusable library" : "Reusable assets"} aria-describedby={navTooltip?.text === "Assets saved to use across chats" ? "navigation-tooltip" : undefined} onMouseEnter={(event) => showNavTooltip(event.currentTarget, redesigned ? "Assets saved to use across chats" : "Assets you can use again")} onMouseLeave={() => setNavTooltip(null)} onFocus={(event) => showNavTooltip(event.currentTarget, redesigned ? "Assets saved to use across chats" : "Assets you can use again")} onBlur={() => setNavTooltip(null)} onClick={() => openWorkspace("assets")}><Icon name="fit" />{redesigned ? "Reusable library" : "Reusable assets"}</button>
            </nav>
            <ChatList agent={agent.name} activeChat={chatName.replace(/^Branch · /, "")} onSelectChat={(name) => { setChatName(name); setChatNameDraft(name); notify(`${name} selected`); }} notify={notify} onArchived={confirmArchive} redesigned={redesigned} stageScope={stageScope} />
          </aside>
        ) : (
          <aside className="rail" aria-label="Compact navigation">
            <button aria-label="Expand navigation" onClick={toggleNavigation}><IconUICollapse /></button>
            <button className="rail-new" aria-label="New chat" onClick={() => handoffDemo ? resetHandoff(handoff.state.scenario) : notify("New chat started")}><IconPlus /></button>
            {!redesigned && <button aria-label="Artefacts" className={activeNav === "artefacts" ? "active" : ""} onClick={() => openWorkspace("artefacts")}><Icon name="file" /></button>}
            <button aria-label="Reusable assets" className={activeNav === "assets" ? "active" : ""} onClick={() => openWorkspace("assets")}><Icon name="fit" /></button>
            {!stageScope && <button aria-label="Side chat" className={activeNav === "sidechat" ? "active" : ""} onClick={() => openWorkspace("sidechat")}><Icon name="comment" /></button>}
          </aside>
        )}

        {!stageScope && <div className={`resize-handle nav-resize-handle ${navOpen ? "" : "disabled"}`} role="separator" aria-label="Resize navigation panel" aria-orientation="vertical" aria-disabled={!navOpen} tabIndex={navOpen ? 0 : -1} onPointerDown={(event) => startPanelResize("nav", event)} onKeyDown={(event) => { if (event.key === "ArrowLeft") resizePanelBy("nav", -16); if (event.key === "ArrowRight") resizePanelBy("nav", 16); }} />}

        <section className={`chat-pane ${chatScrolled ? "conversation-scrolled" : ""}`} onScroll={(event) => setChatScrolled(event.currentTarget.scrollTop > 8)}>
          <header className="pane-header chat-header">
            {redesigned ? <div className="chat-title current-agent-title">{stageScope ? <button className="stage-agent-switch" aria-label="Switch agent" aria-expanded={agentMenu} onClick={() => setAgentMenu(!agentMenu)}><span className="current-agent-avatars"><img src={`${A}${agent.avatar}`} alt="" /></span><IconChevronDown /></button> : <span className="current-agent-avatars">{participantAgents.map((item) => <img key={item.id} src={`${A}${item.avatar}`} alt="" />)}</span>}<span className="chat-heading-copy">{editingChatName ? <input className="chat-name-input" value={chatNameDraft} onChange={(event) => setChatNameDraft(event.currentTarget.value)} onBlur={saveChatName} onFocus={(event) => event.currentTarget.select()} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); if (event.key === "Escape") { setChatNameDraft(chatName); setEditingChatName(false); } }} aria-label="Chat name" autoFocus /> : <button className="chat-name-button" aria-label="Rename chat" onClick={() => { setChatNameDraft(chatName); setEditingChatName(true); }}>{chatName}</button>}<small>Chatting with {stageScope ? agent.name : participantAgents.map((item) => item.name).join(" and ")}</small></span>{stageScope && agentMenu && <AgentMenu current={agentId} choose={chooseAgent} redesigned />}</div> : <div className="chat-title"><Icon name="chat" />{editingChatName ? <input className="chat-name-input" value={chatNameDraft} onChange={(event) => setChatNameDraft(event.currentTarget.value)} onBlur={saveChatName} onFocus={(event) => event.currentTarget.select()} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); if (event.key === "Escape") { setChatNameDraft(chatName); setEditingChatName(false); } }} aria-label="Chat name" autoFocus /> : <button className="chat-name-button" aria-label="Edit chat name" onClick={() => { setChatNameDraft(chatName); setEditingChatName(true); }}>{chatName}</button>}</div>}
            {!redesigned && participantAgents.length > 1 && <div className="chat-participants-summary" aria-label={`Now chatting with ${participantAgents.map((item) => item.name).join(" and ")}`}><span>Now chatting with</span><span className="participant-avatars">{participantAgents.map((item) => <img key={item.id} src={`${A}${item.avatar}`} alt={item.name} />)}</span><strong>{participantAgents.map((item) => item.name).join(" + ")}</strong></div>}
            {redesigned && !stageScope && collaborators.length > 0 && <button className={`header-collaborators ${inviteOpen ? "selected" : ""}`} aria-label={`${collaborators.length} people in this space. Manage access`} aria-expanded={inviteOpen} onClick={() => setInviteOpen(!inviteOpen)}>{collaborators.slice(0, 2).map((person) => <span className="human-avatar small" key={person.id}>{person.initials}</span>)}{collaborators.length > 2 && <span className="collaborator-count">+{collaborators.length - 2}</span>}<span className="header-collaborators-tooltip" role="tooltip">{collaborators.map((person) => person.name).join(", ")} · Click to manage</span></button>}
            {redesigned && !stageScope && <Button className="invite-trigger cascade-header-icon" dataTestId="invite-people" size="small" skin="neutral" variant="text" centerIcon={IconShareOutline} isActive={inviteOpen} aria-label="Invite people" aria-expanded={inviteOpen} onClick={() => setInviteOpen(!inviteOpen)} />}
            {redesigned && !stageScope && <button className={activeNav === "artefacts" ? "selected" : ""} aria-label="Files in this chat" title="Files in this chat" onClick={() => openWorkspace("artefacts")}><Icon name="file" /></button>}
            <button className={settingsOpen ? "selected" : ""} aria-label="Chat settings" aria-expanded={settingsOpen} onClick={() => setSettingsOpen(!settingsOpen)}><Icon name="settings" /></button>
            <button className={`right-panel-toggle ${workspace === "closed" ? "closed" : "open"}`} aria-label={workspace === "closed" ? "Expand right panel" : "Collapse right panel"} onClick={toggleRightPanel}><IconUICollapse /></button>
            {navOpen && workspace !== "closed" && <button className="narrow-workspace-toggle" aria-label="Show workspace" onClick={() => setNavOpen(false)}><Icon name="folder-add" /></button>}
          </header>

          {redesigned && !stageScope && inviteOpen && <InvitePeopleMenu email={inviteEmail} setEmail={setInviteEmail} permission={humanPermission} setPermission={setHumanPermission} collaborators={collaborators} invite={inviteHuman} remove={removeHuman} updatePermission={updateHumanPermission} close={() => setInviteOpen(false)} />}

          {settingsOpen && <div className="workspace-menu chat-settings-menu" role="dialog" aria-label="Chat settings menu">
            <button onClick={() => { setSettingsOpen(false); setPermissionMenu(true); }}><Icon name="settings" /><span>Working style</span><em>{permissionLabel}</em></button>
            <button onClick={() => notify("Memory preference updated")}><Icon name="chat" /><span>Memory</span><em>On</em></button>
            {stageScope ? <button onClick={() => { setSettingsOpen(false); notify("Delete is disabled in this prototype"); }}><IconDelete /><span>Delete chat</span></button> : <><button onClick={() => { setSettingsOpen(false); openWorkspace("history"); }}><Icon name="clock" /><span>Collaboration history</span><em>{activityEvents.length}</em></button><button onClick={() => setAddAgentOpen(!addAgentOpen)}><Icon name="plus" /><span>Add agent to this chat</span><em>{participants.length}</em></button>{addAgentOpen && <div className="settings-agent-picker" aria-label="Choose an agent to add">{agents.filter((item) => !participants.includes(item.id)).map((item) => <button key={item.id} onClick={() => addAgent(item.id)}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{item.role}</small></span><Icon name="plus" /></button>)}{participants.length === agents.length && <p>All available agents are already here.</p>}</div>}</>}
          </div>}

          <div className="conversation" aria-label="Conversation">
            {handoffDemo ? <>
              {messages.map(message => message.role === "system" ? <div className="hf-event" key={message.id}>
                <div className="hf-event-line"><img src={`${A}${agents.find(item => item.id === message.agentId)?.avatar ?? "aura.png"}`} alt=""/><span>{message.text}</span>{message.departed && !participants.includes("aura") && <BringAuraBack onClick={() => addAgent("aura")}/>}</div>
                {message.handoff && <SharedContext message={message} openFile={openArtefactDetail} retry={handoff.retry} canRetry={handoff.state.phase === "failed"}/>}
              </div> : message.role === "user" ? <div className="user-message-wrap hf-message" key={message.id}><div className="user-message">{message.text}</div></div> : <div className={`${message.role === "human" ? "human-message" : "agent-message"} hf-message`} key={message.id}>
                <button className="message-avatar-button" aria-label={`Mention ${message.authorName ?? agentName(message.agentId ?? "aura")}`} onClick={() => mentionParticipant(message.authorName ?? agentName(message.agentId ?? "aura"))}>{message.role === "human" ? <span className="human-avatar">{message.authorInitials}</span> : <img src={`${A}${agents.find(item => item.id === message.agentId)?.avatar ?? "aura.png"}`} alt=""/>}</button>
                <div><button className="message-author message-author-button" onClick={() => mentionParticipant(message.authorName ?? agentName(message.agentId ?? "aura"))}>{message.authorName ?? agentName(message.agentId ?? "aura")}</button><p>{message.text}</p>
                  <HandoffExtras message={message} openFile={openArtefactDetail} onMessage={sendHandoffFollowup} onDraft={text => { setDraft(text); composerInputRef.current?.focus(); }}/>
                  {message.handoff && <SharedContext message={message} openFile={openArtefactDetail} retry={handoff.retry} canRetry={handoff.state.phase === "failed"}/>}
                </div>
              </div>)}
              <HandoffStatus state={handoff.state} stop={handoff.stop} keep={handoff.keep}/>
              {handoff.state.phase === "ready" && <p className="hf-ready-hint">Send the request below to try the handoff <kbd>↵</kbd></p>}
              {handoff.state.phase === "stopped" && <div className="hf-resume"><Button dataTestId="resume-handoff" size="small" skin="neutral" variant="outlined" onClick={handoff.retry}>Continue handoff</Button></div>}
              <div ref={handoffEnd}/>
            </> : <>

            <div className="agent-message"><button className="message-avatar-button" aria-label={`${stageScope ? "Agent" : "Mention"} ${agent.name}`} onClick={() => stageScope ? setAgentMenu(true) : mentionParticipant(agent.name)}><img src={`${A}${agent.avatar}`} alt="" /></button><div>{redesigned && <button className="message-author message-author-button" onClick={() => stageScope ? setAgentMenu(true) : mentionParticipant(agent.name)}>Aura</button>}<p>Hi, I’m {agent.name}. What would you like to create today?</p><div className="reactions"><button aria-label="Copy response" className={copied ? "selected" : ""} onClick={() => { setCopied(true); notify("Response copied"); }}><Icon name="copy" /></button>{redesigned && !stageScope && <button aria-label={`Reply to ${agent.name}`} title="Reply" onClick={() => startReply(agent.name, `Hi, I’m ${agent.name}. What would you like to create today?`)}><Icon name="reply" /></button>}<button aria-label="Like response" className={liked === "like" ? "selected" : ""} onClick={() => { setLiked(liked === "like" ? null : "like"); setFeedbackOpen(false); }}><Icon name="like" /></button><button aria-label="Dislike response" aria-expanded={feedbackOpen} className={liked === "dislike" ? "selected" : ""} onClick={() => { const opening = !feedbackOpen; setLiked(opening ? "dislike" : null); setFeedbackOpen(opening); }}><Icon name="dislike" /></button>{redesigned && !stageScope && <button aria-label="Branch conversation from this response" title="Branch conversation" onClick={() => setBranchOpen(!branchOpen)}><Icon name="writer-lengthen" /></button>}{!redesigned && <span>2.1 seconds</span>}</div></div></div>
            {feedbackOpen && <div className="feedback-menu" role="dialog" aria-label="Response feedback"><strong>Thanks for your feedback!</strong><label htmlFor="response-feedback">If you’d like, tell us what didn’t go well.</label><textarea id="response-feedback" value={feedbackDraft} onChange={(event) => setFeedbackDraft(event.currentTarget.value)} placeholder="Share more details…" /><button onClick={() => { setFeedbackOpen(false); setFeedbackDraft(""); notify("Feedback submitted"); }}>Submit</button></div>}
            {redesigned && !stageScope && branchOpen && <div className="branch-menu" role="dialog" aria-label="Branch this conversation"><button className="branch-close" aria-label="Close branch menu" onClick={() => setBranchOpen(false)}><IconCross /></button><Icon name="writer-lengthen" /><span className="private-branch-badge">Private</span><strong>Branch from here</strong><p>Open a private focused chat with one agent. The group won’t see it unless you share something back.</p><button className="branch-primary" onClick={createBranch}>Branch with {agent.name}</button><button onClick={() => { setBranchOpen(false); setParticipantManagerOpen(true); }}>Choose another agent</button></div>}
            {messages.map((message) => message.role === "user" ? <div className="user-message-wrap" key={message.id}><div className="user-message">{message.text}</div></div> : message.role === "human" ? <div className="human-message" key={message.id}><button className="message-avatar-button" aria-label={`Mention ${message.authorName}`} onClick={() => mentionParticipant(message.authorName ?? "Collaborator")}><span className="human-avatar">{message.authorInitials}</span></button><div><button className="message-author message-author-button" onClick={() => mentionParticipant(message.authorName ?? "Collaborator")}>{message.authorName}</button><p>{message.text}</p></div></div> : message.role === "system" ? <div className="participant-event" key={message.id}><span className="participant-event-avatars">{message.authorInitials ? <span className="human-avatar small">{message.authorInitials}</span> : <img src={`${A}${agents.find((item) => item.id === message.agentId)?.avatar}`} alt="" />}</span><p>{message.text}</p></div> : <AgentReply key={message.id} message={message} redesigned={redesigned && !stageScope} onReply={startReply} onMention={mentionParticipant} />)}
            {redesigned && planVisible && <AgentPlan
              agent={agent}
              status={planStatus}
              onApprove={() => { setPlanStatus("approved"); setAgentWorkState("working"); if (!stageScope) { setPromptQueue((items) => items.map((item, index) => index === 0 ? { ...item, status: "working" } : item)); recordActivity("approval", "You", "Approved Aura’s plan and credit usage"); } else { window.setTimeout(() => { setAgentWorkState("complete"); setArtefacts(["Summer campaign visual"]); }, 900); } notify("Plan approved — Aura is working"); }}
              onRequestChanges={() => stageScope ? setDraft("Please revise the plan: ") : startReply(agent.name, "Proposed plan · Create 3 angle shots of Amy using her current look")}
            />}
            {artefacts.length > 0 && <div className="agent-message artefact-message"><img src={`${A}${agent.avatar}`} alt="" /><div><p>Cool, I got something done for you!</p><button className="conversation-artefact" aria-label="Open Summer campaign visual in workspace" onClick={openArtefactDetail}><img src={`${A}editor-image.png`} alt="Summer campaign visual" /></button><div className="reactions"><button aria-label="Copy artefact"><Icon name="copy" /></button>{redesigned && !stageScope && <button aria-label={`Reply to ${agent.name}`} title="Reply" onClick={() => startReply(agent.name, "Cool, I got something done for you!")}><Icon name="reply" /></button>}<button aria-label="Like artefact"><Icon name="like" /></button><button aria-label="Dislike artefact"><Icon name="dislike" /></button>{!redesigned && <span>12 seconds</span>}</div></div></div>}
            </>}
          </div>

          <div className="composer-wrap">
            {modelMenu && <ModelMenu model={model} setModel={setModel} effort={effort} setEffort={setEffort} speed={speed} setSpeed={setSpeed} close={() => setModelMenu(false)} stageScope={stageScope} />}
            {permissionMenu && <PermissionMenu value={permissionMode} onChange={(value) => { setPermissionMode(value); setPermissionMenu(false); notify("Permission preference updated"); }} />}
            <div className="composer" data-testid="agent-composer" data-figma-node="19359:6844">
              {redesigned && !stageScope && promptQueue.length > 0 && <div className="prompt-queue" role="status"><div><IconClock /><strong>Prompt queue</strong><span>{promptQueue.length}</span></div>{promptQueue.map((item, index) => <div className="prompt-queue-item" key={item.id}><span className={`queue-order queue-status-${item.status}`}>{index + 1}</span><span><b>{item.author}</b><small>{item.text}</small></span>{handoffDemo && !handoff.running && <button className="hf-send-queued" aria-label={`Send queued prompt: ${item.text}`} onClick={() => { sendHandoffFollowup(item.text); setPromptQueue(items => items.filter(queued => queued.id !== item.id)); }}><IconSendOutline/></button>}<em>{handoffDemo && item.status === "approval" ? "Ready to send" : item.status === "approval" ? "Needs approval" : item.status === "blocked" ? "Needs clarification" : item.status === "working" ? "Working" : "Queued"}</em><button aria-label={`Remove ${item.author}'s queued prompt`} onClick={() => { setPromptQueue((items) => items.filter((queued) => queued.id !== item.id)); recordActivity("queue", "You", `Removed ${item.author}'s queued prompt`); }}><IconCross /></button></div>)}</div>}
              {redesigned && !stageScope && replyingTo && <div className="reply-context" role="status"><Icon name="reply" /><span><strong>Replying to {replyingTo.agent}</strong><small>{replyingTo.text}</small></span><button aria-label="Cancel reply" onClick={() => setReplyingTo(null)}><IconCross /></button></div>}
              {participantAgents.length > 1 && <div className="mention-tip" role="note"><span>@ an agent to mention them</span></div>}
              {redesigned && !stageScope && <span className="composer-team-anchor">
                <button className={`chat-team-trigger composer-team-trigger ${participantManagerOpen ? "selected" : ""}`} aria-label="Manage agents in this chat" aria-describedby="chat-team-tooltip" aria-expanded={participantManagerOpen} onClick={() => setParticipantManagerOpen(!participantManagerOpen)}><span className="participant-avatars">{participantAgents.map((item) => <img key={item.id} src={`${A}${item.avatar}`} alt={item.name} />)}</span><IconPlus /><em>{participants.length}</em><span id="chat-team-tooltip" className="chat-team-tooltip" role="tooltip">Add another agent</span></button>
                {participantManagerOpen && <div className="participant-manager" role="dialog" aria-label="Manage agents in this chat">
                  <div className="participant-manager-head"><div><strong>Agents in this chat</strong><span>Add, pause or remove collaborators</span></div><button aria-label="Close agent manager" onClick={() => setParticipantManagerOpen(false)}><IconCross /></button></div>
                  <div className="participant-manager-list">{participantAgents.map((item) => <div className="participant-manager-row" key={item.id}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{pausedParticipants.includes(item.id) ? "Paused" : item.role}</small></span><button disabled={handoffDemo && handoff.running} onClick={() => toggleAgentPause(item.id)}>{pausedParticipants.includes(item.id) ? "Resume" : "Pause"}</button><button className="remove-agent" disabled={participants.length === 1 || (handoffDemo && handoff.running)} onClick={() => removeAgent(item.id)}>Remove</button></div>)}</div>
                  {agents.some((item) => !participants.includes(item.id)) && <><p>Add another agent</p><div className="participant-add-list">{agents.filter((item) => !participants.includes(item.id)).map((item) => <button key={item.id} onClick={() => addAgent(item.id)}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{item.role}</small></span><IconPlus /></button>)}</div></>}
                </div>}
              </span>}
              <textarea
                ref={composerInputRef}
                value={draft}
                onChange={(event) => setDraft(event.currentTarget.value)}
                onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(); } }}
                placeholder={participantAgents.length > 1 ? `Tell ${participantAgents.map((item) => item.name).join(" and ")} what you need...` : `Tell ${agent.name} what you need...`}
                aria-label={participantAgents.length > 1 ? "Message everyone in this chat" : `Message ${agent.name}`}
              />
              <div className="composer-controls">
                <div className="composer-controls-left">
                  <InlineButton dataTestId="add-attachment" size="small" centerIcon={IconPlus} isWithoutBorder isWithoutBackground aria-label="Add attachment" onClick={() => notify("Choose from device, Picsart Drive, or Google Drive")} />
                  <InlineButton dataTestId="model-control" size="small" startIcon={SelectedModelIcon} className={`model-chip ${modelMenu ? "selected" : ""}`} isWithoutBackground={!modelMenu} onClick={() => { setPermissionMenu(false); setModelMenu(!modelMenu); }}><span className="model-label">{model}</span><span className="model-detail"> {effortLabel(effort)}{stageScope ? "" : `, ${speed}`}</span></InlineButton>
                </div>
                <div className="composer-controls-right">
                  <InlineButton dataTestId="ask-mode" size="small" startIcon={permissionMode === "always" ? IconCursorHand : permissionMode === "balanced" ? IconAccounts : IconCursorSelect} className={`ask-mode ${permissionMenu ? "selected" : ""}`} isWithoutBorder isWithoutBackground onClick={() => { setModelMenu(false); setPermissionMenu(!permissionMenu); }}>{permissionLabel}</InlineButton>
                  <InlineButton dataTestId="voice-input" size="small" centerIcon={IconVoiceover} isWithoutBorder isWithoutBackground aria-label="Voice input" onClick={() => notify("Voice input opened")} />
                  <button className="send" aria-label="Send message" onClick={send}><IconSendOutline /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {workspace !== "closed" && !stageScope && <div className="resize-handle workspace-resize-handle" role="separator" aria-label="Resize chat and workspace panels" aria-orientation="vertical" tabIndex={0} onPointerDown={(event) => startPanelResize("chat", event)} onKeyDown={(event) => { if (event.key === "ArrowLeft") resizePanelBy("chat", -16); if (event.key === "ArrowRight") resizePanelBy("chat", 16); }} />}
        {workspace !== "closed" && <Workspace type={workspace} menuOpen={workspaceMenu} setMenuOpen={setWorkspaceMenu} openWorkspace={openWorkspace} close={() => setWorkspace("closed")} notify={notify} artefacts={artefacts} artefactView={artefactView} setArtefactView={setArtefactView} addArtefact={addArtefact} currentAgent={agent} collaborators={collaborators} activityEvents={activityEvents} onActivity={recordActivity} onAgentAnnotation={addFileAnnotationPrompt} focusedChat={focusedChat} startFocusedChat={startFocusedChat} closeFocusedChat={() => setFocusedChat(null)} redesigned={redesigned} stageScope={stageScope} />}
      </div>

      {navTooltip && <div id="navigation-tooltip" className="floating-nav-tooltip" role="tooltip" style={{ top: navTooltip.top, left: navTooltip.left }}>{navTooltip.text}</div>}
      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
      {redesigned && !stageScope && archiveNotice && <div className="archive-confirmation" role="status"><span><strong>{archiveNotice}</strong> archived. See it <a href="#archived-chats" onClick={(event) => { event.preventDefault(); setArchiveNotice(""); setArchivedView(true); }}>here</a>.</span><button aria-label="Dismiss archive confirmation" onClick={() => setArchiveNotice("")}><IconCross /></button></div>}
    </main>
  );
}

function AgentMenu({ current, choose, redesigned = false }: { current: string; choose: (id: string) => void; redesigned?: boolean }) {
  return <div className="agent-menu" role="dialog" aria-label="Switch agent"><strong>{redesigned ? "Replace the agent" : "Switch agent"}</strong><small>{redesigned ? "This changes the specialist in the current chat" : "Choose a specialist for this chat"}</small>{agents.map((item) => <button key={item.id} className={item.id === current ? "active" : ""} onClick={() => choose(item.id)}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{item.id === current && redesigned ? "Currently in this chat" : item.role}</small></span>{item.id === current && <Icon name="tick" />}</button>)}</div>;
}

function NewChatMenu({ start, close }: { start: (id: string) => void; close: () => void }) {
  return <div className="new-chat-menu" role="dialog" aria-label="Start a new chat"><div><strong>Start a new chat</strong><button aria-label="Close new chat menu" onClick={close}><IconCross /></button></div><p>Choose who you want to work with first.</p>{agents.map((item) => <button key={item.id} onClick={() => start(item.id)}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{item.role}</small></span><IconChevronRight /></button>)}</div>;
}

const humanPermissionOptions: Array<{ id: HumanPermission; title: string; description: string }> = [
  { id: "approve", title: "Approve & collaborate", description: "Can message agents and approve work that uses the owner’s credits." },
  { id: "collaborate", title: "Can collaborate", description: "Can message agents and people, but can’t approve credit spend." },
  { id: "comment", title: "Can comment", description: "Can view and comment, but can’t prompt agents." },
];

function InvitePeopleMenu({ email, setEmail, permission, setPermission, collaborators, invite, remove, updatePermission, close }: {
  email: string;
  setEmail: (value: string) => void;
  permission: HumanPermission;
  setPermission: (value: HumanPermission) => void;
  collaborators: HumanCollaborator[];
  invite: () => void;
  remove: (id: string) => void;
  updatePermission: (id: string, permission: HumanPermission) => void;
  close: () => void;
}) {
  const [adding, setAdding] = useState(collaborators.length === 0);
  const submitInvite = () => {
    invite();
    if (email.trim().includes("@")) setAdding(false);
  };
  return <div className="invite-people-menu" role="dialog" aria-label="Invite people to this chat">
    <header><div><strong>People in this space</strong><span>Add people and manage what they can do.</span></div><button aria-label="Close people menu" onClick={close}><IconCross /></button></header>
    {collaborators.length > 0 && <div className="people-list">{collaborators.map((person) => <div className="invited-person" key={person.id}>
      <span className="human-avatar">{person.initials}</span>
      <span><strong>{person.name}</strong><small>{person.id}</small></span>
      <div className="participant-permission" aria-label={`Permission for ${person.name}`}><Select size="small" value={person.permission} label="Choose access" dataTestId={`permission-${person.id}`} onChange={(value) => updatePermission(person.id, value as HumanPermission)}>{humanPermissionOptions.map((option) => <SelectItem value={option.id} key={option.id}>{option.title}</SelectItem>)}</Select></div>
      <button className="remove-person" aria-label={`Remove ${person.name} from this space`} onClick={() => remove(person.id)}>Remove</button>
    </div>)}</div>}
    {!adding && <button className="add-person-handle" onClick={() => setAdding(true)}><IconPlus /><span><strong>Add another person</strong><small>Invite by email and choose their access</small></span></button>}
    {adding && <div className="add-person-panel">
      <div className="add-person-heading"><strong>{collaborators.length > 0 ? "Add another person" : "Invite someone"}</strong>{collaborators.length > 0 && <button aria-label="Cancel adding person" onClick={() => setAdding(false)}><IconCross /></button>}</div>
      <label className="invite-email"><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.currentTarget.value)} placeholder="name@company.com" /></label>
      <fieldset><legend>Choose access</legend>{humanPermissionOptions.map((option) => <button key={option.id} type="button" className={`human-permission-option ${permission === option.id ? "selected" : ""}`} role="radio" aria-checked={permission === option.id} onClick={() => setPermission(option.id)}><span className="permission-radio">{permission === option.id && <span />}</span><span><strong>{option.title}</strong><small>{option.description}</small></span></button>)}</fieldset>
      <Button dataTestId="invite-human-collaborator" size="large" skin="primary" variant="filled" startIcon={IconShareOutline} isFullWidth onClick={submitInvite}>Add to space</Button>
    </div>}
    <div className="owner-credit-note"><IconCredit /><span><strong>Your credits are used when people run or approve agent work.</strong> Only you can change permissions or remove people.</span></div>
  </div>;
}

function AgentReply({ message, redesigned, onReply, onMention = () => {} }: { message: ChatMessage; redesigned: boolean; onReply: (agent: string, text: string) => void; onMention?: (name: string) => void }) {
  const replyAgent = agents.find((item) => item.id === message.agentId) ?? agents[0];
  const isShortReply = message.text.length <= 110;
  return <div className={`agent-message multi-agent-reply ${isShortReply ? "avatar-centered" : ""}`}><button className="message-avatar-button" aria-label={`Mention ${replyAgent.name}`} onClick={() => onMention(replyAgent.name)}><img src={`${A}${replyAgent.avatar}`} alt="" /></button><div><button className="reply-agent-name message-author-button" onClick={() => onMention(replyAgent.name)}>{replyAgent.name}</button><p>{message.text}</p><div className="reactions"><button aria-label={`Copy ${replyAgent.name}'s response`}><Icon name="copy" /></button>{redesigned && <button aria-label={`Reply to ${replyAgent.name}`} title="Reply" onClick={() => onReply(replyAgent.name, message.text)}><Icon name="reply" /></button>}<button aria-label={`Like ${replyAgent.name}'s response`}><Icon name="like" /></button><button aria-label={`Dislike ${replyAgent.name}'s response`}><Icon name="dislike" /></button>{!redesigned && <span>Now</span>}</div></div></div>;
}

function AgentPlan({ agent, status, onApprove, onRequestChanges }: { agent: (typeof agents)[number]; status: PlanStatus; onApprove: () => void; onRequestChanges: () => void }) {
  const approved = status === "approved";
  return <div className="agent-plan-message">
    <img className="agent-plan-avatar" src={`${A}${agent.avatar}`} alt={`${agent.name} avatar`} />
    <article className={`agent-plan-card ${approved ? "approved" : ""}`} aria-label={approved ? "Approved agent plan" : "Proposed agent plan"}>
      <header className="agent-plan-header">
        <span className="agent-plan-title"><Icon name={approved ? "tick" : "flash"} /><strong>{approved ? "Plan approved" : "Proposed plan"}</strong></span>
      </header>
      <div className="agent-plan-summary">
        <h3>Create three angle shots of Amy</h3>
        <p>Using her current look as the base.</p>
      </div>
      <div className="agent-plan-outputs" aria-label="Images to create">
        <span>Front</span><span>Three-quarter</span><span>Side profile</span>
      </div>
      <div className="agent-plan-meta" aria-label="Plan estimate">
        <span><Icon name="clock" /> About 41 sec</span>
        <span className="agent-plan-cost"><em>3 images</em><i aria-hidden="true">·</i><strong>12 credits</strong></span>
      </div>
      {approved ? <div className="agent-plan-progress" role="status"><span aria-hidden="true" /><strong>Starting generation…</strong><small>You can continue chatting while Aura works.</small></div> : <footer className="agent-plan-actions">
        <Button
          dataTestId="approve-agent-plan"
          size="large"
          skin="primary"
          variant="filled"
          startIcon={IconTick}
          isFullWidth
          onClick={onApprove}
        >
          Approve &amp; start
        </Button>
        <Button
          dataTestId="request-agent-plan-changes"
          size="large"
          skin="primary"
          variant="outlined"
          startIcon={IconAddComment}
          isFullWidth
          onClick={onRequestChanges}
        >
          Request changes
        </Button>
      </footer>}
    </article>
  </div>;
}

function ChatRow({ chat, pinned, selected = false, onSelect, onTogglePin, onArchive, showActions = true }: { chat: ChatListItem; pinned: boolean; selected?: boolean; onSelect: () => void; onTogglePin: () => void; onArchive: () => void; showActions?: boolean }) {
  return <div className={`chat-row ${selected ? "selected" : ""}`}>
    <button className="chat-row-main" onClick={onSelect}>{chat.icon ? <Icon name={chat.icon} /> : <img src={`${A}${chat.avatar}`} alt="" />}<span>{chat.name}</span></button>
    {showActions && <span className="chat-row-actions" aria-label={`Actions for ${chat.name}`}>
      <button className={pinned ? "active" : ""} aria-label={pinned ? `Unpin ${chat.name}` : `Pin ${chat.name}`} title={pinned ? "Unpin" : "Pin"} onClick={onTogglePin}><Icon name="pin" /></button>
      <button aria-label={`Archive ${chat.name}`} title="Archive" onClick={onArchive}><Icon name="archive" /></button>
    </span>}
  </div>;
}

function ChatList({ agent, activeChat, onSelectChat, notify, onArchived, redesigned = false, stageScope = false }: { agent: string; activeChat?: string; onSelectChat?: (name: string) => void; notify: (message: string) => void; onArchived?: (chat: ChatListItem) => void; redesigned?: boolean; stageScope?: boolean }) {
  const agentChats: ChatListItem[] = [
    { name: "Campaign concepts", agent: "Aura", icon: "chat", updated: 6 },
    { name: "Social launch", agent: "Aura", icon: "chat", updated: 5 },
  ];
  const chats: ChatListItem[] = [
    { name: "Summer campaign", agent: "Aura", avatar: "aura.png", updated: 4 },
    { name: "Product launch", agent: "Mira", avatar: "agent-mira.png", updated: 3 },
    { name: "Brand refresh", agent: "Riley", avatar: "agent-riley.png", updated: 2 },
    { name: "Weekly content", agent: "Aura", avatar: "aura.png", updated: 1 },
  ];
  const [toolsOpen, setToolsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [agentFilter, setAgentFilter] = useState("All agents");
  const [sort, setSort] = useState<"recent" | "name">("recent");
  const [pinnedChats, setPinnedChats] = useState<string[]>([]);
  const [archivedChats, setArchivedChats] = useState<string[]>([]);
  const allChats = redesigned ? chats : [...agentChats, ...chats];
  const pinned = pinnedChats.map((name) => allChats.find((chat) => chat.name === name)).filter((chat): chat is ChatListItem => chat !== undefined && !archivedChats.includes(chat.name));
  const visibleAgentChats = agentChats.filter((chat) => !pinnedChats.includes(chat.name) && !archivedChats.includes(chat.name));
  const visibleChats = chats
    .filter((chat) => !pinnedChats.includes(chat.name) && !archivedChats.includes(chat.name))
    .filter((chat) => agentFilter === "All agents" || chat.agent === agentFilter)
    .filter((chat) => `${chat.name} ${chat.agent}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : b.updated - a.updated);

  const togglePin = (chat: ChatListItem) => {
    const isPinned = pinnedChats.includes(chat.name);
    setPinnedChats((items) => isPinned ? items.filter((name) => name !== chat.name) : [chat.name, ...items]);
    notify(`${chat.name} ${isPinned ? "unpinned" : "pinned"}`);
  };

  const archive = (chat: ChatListItem) => {
    setPinnedChats((items) => items.filter((name) => name !== chat.name));
    setArchivedChats((items) => items.includes(chat.name) ? items : [...items, chat.name]);
    if (onArchived) onArchived(chat);
    else notify(`${chat.name} archived`);
  };

  return <div className="chat-list">
    {!stageScope && pinned.length > 0 && <div className="pinned-chats"><p className="pinned-chats-label">Pinned</p>{pinned.map((chat) => <ChatRow key={chat.name} chat={chat} pinned selected={chat.name === activeChat} onSelect={() => onSelectChat?.(chat.name)} onTogglePin={() => togglePin(chat)} onArchive={() => archive(chat)} />)}</div>}
    {!redesigned && <><p className="agent-projects-label"><span>Your chats with</span><em>{agent}</em></p>
      {visibleAgentChats.map((chat) => <ChatRow key={chat.name} chat={chat} pinned={false} selected={chat.name === activeChat} onSelect={() => onSelectChat?.(chat.name)} onTogglePin={() => togglePin(chat)} onArchive={() => archive(chat)} />)}
    </>}
    <div className="all-projects-tools"><div className="all-projects-header"><span>{redesigned ? "Recent work" : "All chats"}</span>{!stageScope && <button className={toolsOpen ? "active" : ""} aria-label="Search, filter and sort chats" aria-expanded={toolsOpen} onClick={() => setToolsOpen(!toolsOpen)}><Icon name="filter" /></button>}</div>
    {!stageScope && toolsOpen && <div className="chat-tools-menu" role="dialog" aria-label="Search, filter and sort chats">
      <label className="chat-search"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search chats or agents" aria-label="Search chats or agents" /></label>
      <div className="chat-tools-section"><span>Filter by agent</span><div className="agent-filters" role="listbox" aria-label="Filter chats by agent">{["All agents", "Aura", "Mira", "Riley"].map((name) => { const filterAgents = name === "All agents" ? agents : agents.filter((item) => item.name === name); return <button key={name} role="option" aria-selected={agentFilter === name} className={agentFilter === name ? "selected" : ""} onClick={() => setAgentFilter(name)}><span className="agent-filter-heads">{filterAgents.map((item) => <img key={item.id} src={`${A}${item.avatar}`} alt="" />)}</span><span>{name}</span>{agentFilter === name && <Icon name="tick" />}</button>; })}</div></div>
      <div className="chat-tools-section"><span>Sort chats</span><button className={`sort-option ${sort === "recent" ? "selected" : ""}`} onClick={() => setSort("recent")}><Icon name="sorting" />Most recent{sort === "recent" && <Icon name="tick" />}</button><button className={`sort-option ${sort === "name" ? "selected" : ""}`} onClick={() => setSort("name")}><Icon name="sorting" />Chat name A–Z{sort === "name" && <Icon name="tick" />}</button></div>
    </div>}</div>
    {visibleChats.map((chat) => <ChatRow key={chat.name} chat={chat} pinned={false} selected={chat.name === activeChat} onSelect={() => onSelectChat?.(chat.name)} onTogglePin={() => togglePin(chat)} onArchive={() => archive(chat)} showActions={!stageScope} />)}
    {visibleChats.length === 0 && <p className="no-chats">No matching chats</p>}
  </div>;
}

function Workspace({ type, menuOpen, setMenuOpen, openWorkspace, close, notify, artefacts, artefactView, setArtefactView, addArtefact, currentAgent, collaborators, activityEvents, onActivity, onAgentAnnotation, focusedChat, startFocusedChat, closeFocusedChat, redesigned = false, stageScope = false }: { type: Workspace; menuOpen: boolean; setMenuOpen: (open: boolean) => void; openWorkspace: (next: Workspace) => void; close: () => void; notify: (message: string) => void; artefacts: string[]; artefactView: ArtefactView; setArtefactView: (view: ArtefactView) => void; addArtefact: () => void; currentAgent: (typeof agents)[number]; collaborators: HumanCollaborator[]; activityEvents: ActivityEvent[]; onActivity: (kind: ActivityEvent["kind"], actor: string, text: string) => void; onAgentAnnotation: (text: string) => void; focusedChat: FocusedChat | null; startFocusedChat: (chat: FocusedChat) => void; closeFocusedChat: () => void; redesigned?: boolean; stageScope?: boolean }) {
  const [activeFile, setActiveFile] = useState<"other" | "current">("current");
  const viewingArtefactDetail = type === "artefacts" && artefactView === "detail";
  const showArtefactCollection = type === "artefacts" && artefactView === "collection";
  if (stageScope) {
    const panelTitle = artefactView === "detail" ? "Editor" : type === "assets" ? "Reusable library" : "Thread assets";
    return <section className="workspace-pane stage-workspace-pane">
      <header className="pane-header workspace-tabs"><span className="workspace-view-title">{panelTitle}</span><button className="close-workspace" aria-label="Close workspace" onClick={close}><IconCross /></button></header>
      {artefactView === "detail" ? <div className="stage-asset-editor">
        <div className="stage-editor-toolbar"><button onClick={() => setArtefactView("collection")}><Icon name="back" />Back</button><span>Crop</span><span>Text</span><span>Adjust</span><button onClick={() => notify("Download prepared")}><Icon name="download" />Download</button></div>
        <div className="stage-editor-canvas"><img src={`${A}editor-image.png`} alt="Summer campaign visual in the embedded editor" /></div>
        <footer><strong>Summer campaign visual.jpg</strong><span>Saved</span></footer>
      </div> : <div className="stage-asset-library">
        <p>{type === "assets" ? "Assets saved for reuse across agent chats." : "Generated and uploaded files from this thread."}</p>
        <button onClick={() => setArtefactView("detail")}><img src={`${A}editor-image.png`} alt="" /><span><strong>Summer campaign visual.jpg</strong><small>Image · created by {currentAgent.name}</small></span></button>
      </div>}
    </section>;
  }
  return <section className="workspace-pane"><header className="pane-header workspace-tabs">{stageScope ? <span className="workspace-view-title">{type === "assets" ? "Reusable library" : "Thread assets"}</span> : type === "history" ? <span className="workspace-view-title">Collaboration history</span> : <><button className={type === "artefacts" ? "active" : ""} onClick={() => { setActiveFile("other"); setArtefactView("collection"); openWorkspace("artefacts"); }}>{redesigned ? "Files" : "Artefacts"}</button><button className={type === "assets" ? "active" : ""} onClick={() => { setActiveFile("current"); openWorkspace("assets"); }}>{redesigned ? "Cowork" : "Campaign brief"}</button></>}{!stageScope && type === "sidechat" && <span className="workspace-private-label">Private branch</span>}{!stageScope && <button className={`folder ${menuOpen ? "selected" : ""}`} aria-label="Workspace menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name="folder-add" /></button>}<button className="close-workspace" aria-label="Close workspace" onClick={close}><IconCross /></button></header>
    {!stageScope && menuOpen && <div className="workspace-menu"><button onClick={addArtefact}><Icon name="file" />{redesigned ? "Add file to this chat" : "Add artefact"}</button><button onClick={() => openWorkspace("assets")}><Icon name="fit" />Open coworking file</button><button onClick={() => openWorkspace("sidechat")}><Icon name="comment" />Private branch</button></div>}
    {showArtefactCollection && artefacts.length === 0 && <EmptyState title={redesigned ? "Files created or uploaded in this chat will appear here." : "You haven’t created any artefacts yet, should we kick off?"} />}
    {showArtefactCollection && artefacts.length > 0 && <div className="artefact-collection" aria-label="Artefacts collection">{artefacts.map((artefact, index) => <button className="artefact-card" key={`${artefact}-${index}`} onClick={() => setArtefactView("detail")}><img src={`${A}editor-image.png`} alt="" /><span>{artefact}</span></button>)}</div>}
    {viewingArtefactDetail && <ArtefactDetail notify={notify} back={() => setArtefactView("collection")} collaborators={collaborators} onActivity={onActivity} onAgentAnnotation={onAgentAnnotation} />}
    {type === "assets" && <ArtefactDetail notify={notify} collaborators={collaborators} onActivity={onActivity} onAgentAnnotation={onAgentAnnotation} />}
    {!stageScope && type === "history" && <AuditHistory events={activityEvents} />}
    {!stageScope && type === "sidechat" && (focusedChat ? <FocusedChatPane config={focusedChat} close={closeFocusedChat} notify={notify} /> : <SideChatFlow currentAgent={currentAgent} start={startFocusedChat} />)}
  </section>;
}

function ArchivedChatsView({ chats, back, restore }: { chats: ChatListItem[]; back: () => void; restore: (chatName: string) => void }) {
  return <main className="archived-chats-view" id="archived-chats">
    <header><div className="archived-brand"><img src={`${A}picsart-logo.svg`} alt="Picsart" /></div><button onClick={back}><Icon name="back" />Back to chats</button></header>
    <section><div className="archived-heading"><span className="archived-heading-icon"><Icon name="archive" /></span><div><p>Chat history</p><h1>Archived chats</h1><span>Chats you archive are kept here and can be restored at any time.</span></div></div>
      <div className="archived-list">{chats.length === 0 ? <div className="archived-empty"><Icon name="archive" /><h2>No archived chats</h2><p>Chats you archive will appear here.</p></div> : chats.map((chat) => <article key={chat.name}><div className="archived-chat-avatar">{chat.icon ? <Icon name={chat.icon} /> : <img src={`${A}${chat.avatar}`} alt="" />}</div><span><strong>{chat.name}</strong><small>With {chat.agent}</small></span><button onClick={() => restore(chat.name)}>Restore</button></article>)}</div>
    </section>
  </main>;
}

function SideChatFlow({ currentAgent, start }: { currentAgent: (typeof agents)[number]; start: (chat: FocusedChat) => void }) {
  const [stage, setStage] = useState<"choice" | "agent" | "context">("choice");
  const [selectedAgent, setSelectedAgent] = useState(currentAgent.id);
  const selected = agents.find((item) => item.id === selectedAgent) ?? currentAgent;

  const chooseContext = (context: ChatContext) => start({ agentId: selectedAgent, context });
  return <div className="side-chat-flow">
    <div className="side-chat-card" role="dialog" aria-label="Start a focused chat">
      {stage !== "choice" && <button className="flow-back" aria-label="Go back" onClick={() => setStage(stage === "context" && selectedAgent !== currentAgent.id ? "agent" : "choice")}><Icon name="back" /></button>}
      {stage === "choice" && <><Icon name="comment" /><span className="private-branch-badge">Private</span><h2>Start a private branch</h2><p>Brainstorm with one agent without disrupting or notifying the group.</p><button className="flow-option" onClick={() => { setSelectedAgent(currentAgent.id); setStage("context"); }}><img src={`${A}${currentAgent.avatar}`} alt="" /><span><strong>Branch with {currentAgent.name}</strong><small>Open a private chat from this point</small></span><Icon name="chevron" /></button><button className="flow-option" onClick={() => setStage("agent")}><span className="agent-stack">{agents.filter((item) => item.id !== currentAgent.id).slice(0, 2).map((item) => <img key={item.id} src={`${A}${item.avatar}`} alt="" />)}</span><span><strong>Choose another agent</strong><small>Start a private branch with a different specialist</small></span><Icon name="chevron" /></button></>}
      {stage === "agent" && <><h2>Choose an agent</h2><p>Select who you want to work with in the focused chat.</p><div className="focused-agent-list">{agents.filter((item) => item.id !== currentAgent.id).map((item) => <button key={item.id} onClick={() => { setSelectedAgent(item.id); setStage("context"); }}><img src={`${A}${item.avatar}`} alt="" /><span><strong>{item.name}</strong><small>{item.role}</small></span><Icon name="chevron" /></button>)}</div></>}
      {stage === "context" && <><img className="focused-agent-avatar" src={`${A}${selected.avatar}`} alt="" /><h2>What should {selected.name} know?</h2><p>Choose whether this focused chat should include what you’re already working on.</p><button className="context-option" onClick={() => chooseContext("current")}><Icon name="file" /><span><strong>Continue this work</strong><small>Include this conversation, project and open files</small></span></button><button className="context-option" onClick={() => chooseContext("fresh")}><Icon name="plus" /><span><strong>Start fresh</strong><small>Open a clean chat without existing context</small></span></button></>}
    </div>
  </div>;
}

function FocusedChatPane({ config, close, notify }: { config: FocusedChat; close: () => void; notify: (message: string) => void }) {
  const focusedAgent = agents.find((item) => item.id === config.agentId) ?? agents[0];
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 1, role: "agent", agentId: focusedAgent.id, text: config.context === "current" ? "I have the context from your main chat. What should we focus on here?" : "This is a fresh chat. What would you like to work on?" }]);
  const sendFocused = () => {
    if (!draft.trim()) { notify("Type a message first"); return; }
    const next = Date.now();
    setMessages((items) => [...items, { id: next, role: "user", text: draft.trim() }, { id: next + 1, role: "agent", agentId: focusedAgent.id, text: agentReply(focusedAgent.id) }]);
    setDraft("");
  };
  return <div className="focused-chat-pane">
    <header className="focused-chat-header"><div><img src={`${A}${focusedAgent.avatar}`} alt="" /><span><strong>{focusedAgent.name}</strong><small>Private branch · {config.context === "current" ? "Context inherited from the group" : "Fresh start"}</small></span></div><span className="private-branch-badge">Only you + {focusedAgent.name}</span><button aria-label="Close private branch" onClick={close}><Icon name="cross" /></button></header>
    <div className="focused-conversation">{messages.map((message) => message.role === "user" ? <div className="focused-user-message" key={message.id}>{message.text}</div> : <AgentReply key={message.id} message={message} redesigned={false} onReply={() => {}} />)}</div>
    <div className="focused-composer"><textarea value={draft} onChange={(event) => setDraft(event.currentTarget.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendFocused(); } }} placeholder={`Tell ${focusedAgent.name} what you need...`} aria-label={`Message ${focusedAgent.name} in focused chat`} /><div><span>{config.context === "current" ? "Context shared from main chat" : "No existing context shared"}</span><button aria-label="Send focused message" onClick={sendFocused}><Icon name="send" /></button></div></div>
  </div>;
}

function ArtefactDetail({ notify, back, collaborators, onActivity, onAgentAnnotation }: { notify: (message: string) => void; back?: () => void; collaborators: HumanCollaborator[]; onActivity: (kind: ActivityEvent["kind"], actor: string, text: string) => void; onAgentAnnotation: (text: string) => void }) {
  const [selection, setSelection] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [action, setAction] = useState<"agent" | "people" | null>(null);
  const [annotationDraft, setAnnotationDraft] = useState("");
  const [threads, setThreads] = useState<Array<{ id: number; type: "agent" | "people"; text: string; status: string }>>([]);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const pointerPosition = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
    };
  };

  const startSelection = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerPosition(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = start;
    setSelection({ x: start.x, y: start.y, width: 0, height: 0 });
    setAction(null);
    setAnnotationDraft("");
  };

  const updateSelection = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const current = pointerPosition(event);
    setSelection({ x: Math.min(dragStart.current.x, current.x), y: Math.min(dragStart.current.y, current.y), width: Math.abs(current.x - dragStart.current.x), height: Math.abs(current.y - dragStart.current.y) });
  };

  const finishSelection = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    dragStart.current = null;
    setSelection((current) => current && current.width >= 3 && current.height >= 3 ? current : null);
  };

  const discardSelection = () => {
    setSelection(null);
    setAction(null);
    setAnnotationDraft("");
  };

  const sendAnnotation = () => {
    const text = annotationDraft.trim();
    if (!text || !action) { notify("Write a note before sending"); return; }
    setThreads((items) => [...items, { id: Date.now(), type: action, text, status: action === "agent" ? "Queued for Aura" : "Open discussion" }]);
    if (action === "agent") onAgentAnnotation(text);
    else {
      onActivity("comment", "You", `Commented on a selected image region: ${text}`);
      notify("Comment shared with people in this chat");
    }
    setAnnotationDraft("");
    setAction(null);
    setSelection(null);
  };

  return <div className="asset-workspace artefact-detail coworking-detail">
    <div className="asset-head">{back && <button className="artefact-back" aria-label="Back to files" onClick={back}><Icon name="back" /></button>}<span>Summer campaign visual.jpg</span><div className="file-presence" aria-label="People currently viewing this file"><span className="human-avatar small">YO</span>{collaborators.slice(0, 2).map((person) => <span className="human-avatar small" key={person.id} title={`${person.name} is viewing`}>{person.initials}</span>)}<em>{1 + collaborators.length} viewing</em></div><div><button className="download-asset" aria-label="Download" onClick={() => notify("Download prepared")}><Icon name="download" /></button></div></div>
    <div className="coworking-canvas">
      <div className="region-selection-surface" role="button" tabIndex={0} aria-label="Drag to select a region to annotate" onPointerDown={startSelection} onPointerMove={updateSelection} onPointerUp={finishSelection} onPointerCancel={discardSelection}><img className="editor-image" src={`${A}editor-image.png`} alt="Summer campaign visual" draggable={false} /></div>
      {selection && <div className="selected-region" aria-label="Selected image region" style={{ left: `${selection.x}%`, top: `${selection.y}%`, width: `${selection.width}%`, height: `${selection.height}%` }}><span>Selected region</span></div>}
      {selection && !action && <div className="region-action-menu" role="dialog" aria-label="Choose annotation type"><strong>What would you like to do here?</strong><InlineButton dataTestId="annotation-ask-aura" size="small" startIcon={IconWriterLengthen} isFullWidth alignment="start" onClick={() => setAction("agent")}>Ask Aura to change</InlineButton><InlineButton dataTestId="annotation-comment-people" size="small" startIcon={IconAddComment} isFullWidth alignment="start" onClick={() => setAction("people")}>Comment for people</InlineButton><Button dataTestId="annotation-cancel-selection" className="cascade-icon-action" size="small" skin="neutral" variant="text" centerIcon={IconCross} aria-label="Cancel region selection" onClick={discardSelection} /></div>}
      {action && <div className={`annotation-composer annotation-${action}`}><header><span>{action === "agent" ? <img src={`${A}aura.png`} alt="" /> : <span className="human-avatar small">YO</span>}</span><div><strong>{action === "agent" ? "Ask Aura to change" : "Comment for people"}</strong><small>{action === "agent" ? "This becomes a targeted prompt after you send it." : "People see this as an anchored discussion."}</small></div><Button dataTestId="annotation-close-composer" className="cascade-icon-action" size="small" skin="neutral" variant="text" centerIcon={IconCross} aria-label="Close annotation composer" onClick={() => setAction(null)} /></header><textarea value={annotationDraft} onChange={(event) => setAnnotationDraft(event.currentTarget.value)} placeholder={action === "agent" ? "Describe the change for Aura…" : "Leave a comment for collaborators…"} autoFocus /><div className="annotation-actions"><Button dataTestId="annotation-delete" className="cascade-icon-action annotation-delete" size="small" skin="neutral" variant="text" centerIcon={IconDelete} aria-label="Delete annotation" onClick={discardSelection} /><Button dataTestId="annotation-send" className="cascade-icon-action" size="small" skin="primary" variant="filled" centerIcon={IconSendOutline} aria-label={action === "agent" ? "Send to Aura" : "Send comment"} onClick={sendAnnotation} /></div></div>}
      <div className="annotation-pins" aria-live="polite">{threads.map((thread, index) => <button key={thread.id} className={`annotation-pin pin-${thread.type}`} style={{ top: `${34 + index * 12}%`, left: `${58 + index * 7}%` }} title={thread.text}>{thread.type === "agent" ? <img src={`${A}aura.png`} alt="" /> : <IconAddComment />}<span>{index + 1}</span></button>)}</div>
    </div>
    <div className="coworking-footer"><span><IconCursorSelect />Select a region to ask Aura or start a discussion.</span>{threads.length > 0 && <div className="thread-summary">{threads.map((thread) => <article key={thread.id}><span>{thread.type === "agent" ? <img src={`${A}aura.png`} alt="" /> : <IconAddComment />}</span><div><strong>{thread.type === "agent" ? "Aura request" : "People comment"}</strong><small>{thread.text}</small></div><em>{thread.status}</em></article>)}</div>}</div>
  </div>;
}

function AuditHistory({ events }: { events: ActivityEvent[] }) {
  return <div className="audit-history"><header><IconClock /><div><strong>Collaboration history</strong><span>Invites, access changes, approvals, prompts, annotations and comments.</span></div></header><div className="audit-timeline">{[...events].reverse().map((event) => <article key={event.id}><span className={`audit-mark audit-${event.kind}`}><Icon name={event.kind === "comment" ? "comment" : event.kind === "annotation" ? "writer-lengthen" : event.kind === "queue" ? "clock" : event.kind === "branch" ? "reply" : "tick"} /></span><div><strong>{event.actor}</strong><p>{event.text}</p><small>{event.time}</small></div></article>)}</div></div>;
}

function EmptyState({ title }: { title: string }) {
  return <div className="empty-state"><img className="empty-art" src={`${A}empty-artefacts.png`} alt="" /><p>{title}</p></div>;
}

const effortOptions = [
  { label: "Low", value: 20 },
  { label: "Medium", value: 45 },
  { label: "High", value: 75 },
  { label: "Extra", value: 88 },
  { label: "Max", value: 100 },
];

const permissionOptions: Array<{ value: PermissionMode; label: string; description: string; Icon: typeof IconCursorHand }> = [
  { value: "always", label: "Always ask", description: "The agent will always ask for your permission before performing all tasks.", Icon: IconCursorHand },
  { value: "balanced", label: "Balanced", description: "The agent will only ask for permission when it comes to high stake tasks.", Icon: IconAccounts },
  { value: "autonomous", label: "Full autonomy", description: "The agent will not ask your permission to perform any tasks.", Icon: IconCursorSelect },
];

function PermissionMenu({ value, onChange }: { value: PermissionMode; onChange: (value: PermissionMode) => void }) {
  return <div className="permission-layer" role="dialog" aria-label="Agent action permissions">
    <div className="permission-menu">
      <h2>How should this agent actions be approved?</h2>
      <div className="permission-options" role="radiogroup" aria-label="Agent action approval">
        {permissionOptions.map(({ value: optionValue, label, description, Icon: PermissionIcon }) => <button
          key={optionValue}
          className={`permission-option ${value === optionValue ? "active" : ""}`}
          role="radio"
          aria-checked={value === optionValue}
          onClick={() => onChange(optionValue)}
        >
          <span className="permission-option-title"><PermissionIcon aria-hidden="true" /><strong>{label}</strong></span>
          <span className="permission-option-description">{description}</span>
          {value === optionValue && <IconTickCircleOutline className="permission-check" aria-hidden="true" />}
        </button>)}
      </div>
    </div>
  </div>;
}

function ModelMenu({ model, setModel, effort, setEffort, speed, setSpeed, close, stageScope = false }: { model: string; setModel: (model: string) => void; effort: number; setEffort: (effort: number) => void; speed: string; setSpeed: (speed: string) => void; close: () => void; stageScope?: boolean }) {
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);
  const [effortOpen, setEffortOpen] = useState(false);
  const selectedEffort = effortLabel(effort);
  const models = [
    { name: "Fable 5", description: "Creative reasoning model", icon: "model-fable.svg", credits: "~5.32", isFable: true },
    { name: "GPT 4o", description: "General purpose model", icon: "model-gpt.svg", credits: "~4.78" },
    { name: "GPT 4o Mini", description: "Fast, lightweight model", icon: "model-gpt.svg", credits: "~1.24" },
  ];
  const activeHoverModel = models.find((item) => item.name === hoveredModel);

  return <div className="model-layer" role="dialog" aria-label="Model, effort and speed selector">
    <div className="model-menu">
      <div className="model-menu-section model-section">
        <div className="model-menu-heading"><span>Model</span><button className="model-menu-close" aria-label="Close model selector" onClick={close}>×</button></div>
        <div className="model-list" role="radiogroup" aria-label="Model">
          {models.map((item) => <button
            className={`model-row ${model === item.name ? "active" : ""}`}
            role="radio"
            aria-checked={model === item.name}
            onMouseEnter={() => setHoveredModel(item.name)}
            onMouseLeave={() => setHoveredModel(null)}
            onFocus={() => setHoveredModel(item.name)}
            onBlur={() => setHoveredModel(null)}
            onClick={() => setModel(item.name)}
            key={item.name}
          >
            <span className="model-icon-frame">{item.isFable ? <IconClaudeSonnet aria-hidden="true" /> : <img src={`${A}${item.icon}`} alt="" />}</span>
            <span className="model-row-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
            {model === item.name && <IconTickCircleOutline className="model-check" aria-hidden="true" />}
          </button>)}
        </div>
      </div>

      <div className="model-menu-section effort-section">
        <div className="model-menu-heading"><span>Effort <InfoTip text="Controls how deeply the model reasons." /></span></div>
        <button className={`effort-trigger ${effortOpen ? "open" : ""}`} aria-expanded={effortOpen} aria-controls="effort-options" onClick={() => setEffortOpen(!effortOpen)}><span>{selectedEffort}</span><IconChevronRight aria-hidden="true" /></button>
      </div>

      {!stageScope && <div className="model-menu-section speed-section">
        <div className="model-menu-heading"><span>Speed <InfoTip text="Controls how quickly the model responds." /></span></div>
        <div className="speed-toggle" role="radiogroup" aria-label="Speed">
          <button role="radio" aria-checked={speed === "Normal"} className={speed === "Normal" ? "active" : ""} onClick={() => setSpeed("Normal")}>Normal</button>
          <button role="radio" aria-checked={speed === "Fast"} className={speed === "Fast" ? "active" : ""} onClick={() => setSpeed("Fast")}>Fast</button>
        </div>
      </div>}
    </div>

    {!stageScope && activeHoverModel && <div className="model-cost-card" role="tooltip">
      <div className="credit-estimate"><img src={`${A}credit.svg`} alt="" /><strong>{activeHoverModel.credits} <span>credits</span></strong></div>
      <div><h3>Average message cost</h3><p>Cost for an average message using this model. Longer or more complex chats use more.</p></div>
    </div>}

    {effortOpen && <div className="effort-menu" id="effort-options" role="radiogroup" aria-label="Effort">
      {effortOptions.map((item) => <button key={item.label} role="radio" aria-checked={selectedEffort === item.label} className={selectedEffort === item.label ? "active" : ""} onClick={() => { setEffort(item.value); setEffortOpen(false); }}><span>{item.label}</span>{selectedEffort === item.label && <IconTickCircleOutline className="effort-check" aria-hidden="true" />}</button>)}
    </div>}
  </div>;
}

function InfoTip({ text }: { text: string }) {
  return <span className="info-tip">
    <button className="info-tip-trigger" aria-label={text}><IconInfoOutline aria-hidden="true" /></button>
    <span className="info-tip-bubble" role="tooltip">{text}</span>
  </span>;
}
