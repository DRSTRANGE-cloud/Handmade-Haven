import React, { useState, useRef, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import axios from "axios";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import logo from "../assets/images/logo.png";

const C = {
  primary: "#8b1e1e",
  primary2: "#a52424",
  accent: "#b85c38",
  light: "#fdf6f0",
  surface: "#ffffff",
  border: "rgba(139,30,30,0.12)",
  text: "#3a0f0f",
  muted: "#7a4030",
  soft: "rgba(139,30,30,0.06)",
  shadow: "rgba(73,20,20,0.14)",
  primaryGlow: "rgba(139,30,30,0.30)",
};

const CHAT_WIDTH = "390px";
const CHAT_HEIGHT = "590px";
const MOBILE_BREAKPOINT = "768px";

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const bounce = keyframes`
  0%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-5px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    box-shadow: 0 5px 18px ${C.primaryGlow};
  }
  50% {
    box-shadow: 0 8px 28px rgba(139,30,30,0.42);
  }
`;
const QUICK_ACTIONS = [
  { label: "📦 My Orders", msg: "Show me my recent orders" },
  { label: "🚚 Track Order", msg: "How can I track my order?" },
  { label: "💳 Payments", msg: "What payment methods do you have?" },
  { label: "🔄 Returns", msg: "What is your return policy?" },
  { label: "🛍️ Recommend", msg: "Can you recommend some products?" },
  { label: "📞 Support", msg: "How do I contact support?" },
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Namaste! 🙏 I'm your Handmade Haven assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [unread, setUnread] = useState(0);
  const [requestFailed, setRequestFailed] = useState(false);
  const [lastFailedMessage, setLastFailedMessage] = useState("");

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const lastSentAtRef = useRef(0);
  const focusTimeoutRef = useRef(null);

  const { userInfo } = useSelector((s) => s.userLogin);
  const routerHistory = useHistory();

  // Keep the latest message visible.
  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    bottomRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [messages, loading]);

  // Focus input when chat opens and clean up the timeout.
  useEffect(() => {
    if (open) {
      setUnread(0);
      focusTimeoutRef.current = setTimeout(() => {
        inputRef.current?.focus();
      }, 250);
    }

    return () => {
      if (focusTimeoutRef.current) {
        clearTimeout(focusTimeoutRef.current);
      }
    };
  }, [open]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();

    if (!msg || loading) return;
    if (Date.now() - lastSentAtRef.current < 700) return;

    lastSentAtRef.current = Date.now();

    setInput("");
    setRequestFailed(false);
    setLastFailedMessage("");
    setMessages((prev) => [...prev, { from: "user", text: msg }]);
    setLoading(true);

    if (!userInfo) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: "Please sign in to use the full chat experience — including order tracking! 🔐",
          },
        ]);
        setLoading(false);
      }, 500);

      return;
    }

    try {
      const { data } = await axios.post(
        "/api/chat",
        {
          message: msg,
          conversationHistory: history,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        },
      );

      const reply =
        data?.reply ||
        "I'm here to help! Try asking about orders, products, or payments.";

      setMessages((prev) => [...prev, { from: "bot", text: reply }]);

      setHistory(
        Array.isArray(data?.updatedHistory) ? data.updatedHistory : history,
      );

      if (!open) {
        setUnread((count) => count + 1);
      }
    } catch (err) {
      console.error("Chat error:", err);

      setRequestFailed(true);
      setLastFailedMessage(msg);

      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Server is busy. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const parseText = (text) => {
    const match = text.match(/\[NAVIGATE:(.*?)\]/);

    if (match) {
      return {
        text: text.replace(/\[NAVIGATE:.*?\]/, "").trim(),
        path: match[1],
      };
    }

    return { text, path: null };
  };

  const navigateTo = (path) => {
    routerHistory.push(path);
    setOpen(false);
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <>
      <FloatBtn
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        aria-expanded={open}
        aria-controls="haven-chat-panel"
      >
        {open ? (
          <CloseIcon aria-hidden="true">×</CloseIcon>
        ) : (
          <LogoImg src={logo} alt="" />
        )}

        {!open && unread > 0 && (
          <Badge aria-label={`${unread} unread messages`}>
            {unread > 9 ? "9+" : unread}
          </Badge>
        )}
      </FloatBtn>

      {open && (
        <Panel id="haven-chat-panel" role="dialog" aria-label="Haven Assistant">
          <Header>
            <HeaderLogo src={logo} alt="" />

            <HeaderInfo>
              <HeaderName>Haven Assistant</HeaderName>
              <HeaderStatus>
                <OnlineDot />
                Online — here to help
              </HeaderStatus>
            </HeaderInfo>

            <CloseBtn
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </CloseBtn>
          </Header>

          <Messages aria-live="polite" aria-relevant="additions">
            {messages.map((message, index) => {
              const { text, path } = parseText(message.text);
              const isUser = message.from === "user";

              return (
                <BubbleRow key={index} user={isUser}>
                  {!isUser && <BotAvatar src={logo} alt="" />}

                  <BubbleWrap user={isUser}>
                    <Bubble user={isUser}>
                      {text.split("\n").map((line, lineIndex) => (
                        <React.Fragment key={lineIndex}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}

                      {path && (
                        <NavBtn type="button" onClick={() => navigateTo(path)}>
                          Go there →
                        </NavBtn>
                      )}
                    </Bubble>
                  </BubbleWrap>
                </BubbleRow>
              );
            })}

            {loading && (
              <BubbleRow>
                <BotAvatar src={logo} alt="" />
                <TypingBubble>
                  <TypingDots>
                    <Dot />
                    <Dot />
                    <Dot />
                  </TypingDots>
                </TypingBubble>
              </BubbleRow>
            )}

            <div ref={bottomRef} />
          </Messages>

          <Chips aria-label="Suggested questions">
            {QUICK_ACTIONS.map((action) => (
              <Chip
                key={action.label}
                type="button"
                onClick={() => sendMessage(action.msg)}
                disabled={loading}
              >
                {action.label}
              </Chip>
            ))}
          </Chips>

          {requestFailed && lastFailedMessage && (
            <RetryBar>
              <RetryText>Message could not be sent.</RetryText>

              <RetryBtn
                type="button"
                onClick={() => sendMessage(lastFailedMessage)}
                disabled={loading}
              >
                Retry
              </RetryBtn>
            </RetryBar>
          )}

          <InputRow>
            <ChatInput
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a message..."
              disabled={loading}
              aria-label="Type your message"
            />

            <SendBtn
              type="button"
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              ➤
            </SendBtn>
          </InputRow>
        </Panel>
      )}
    </>
  );
};

export default Chatbot;

// ============================================================
// STYLED COMPONENTS
// ============================================================

// Floating launcher — no dark border or black outline.
const FloatBtn = styled.button`
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  z-index: 9999;

  width: 62px;
  height: 62px;

  display: grid;
  place-items: center;

  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 50%;

  background: linear-gradient(135deg, ${C.primary}, ${C.primary2});
  color: #fff;

  cursor: pointer;
  overflow: visible;

  animation: ${pulse} 2.8s ease-in-out infinite;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 10px 30px ${C.primaryGlow};
  }

  &:active {
    transform: scale(0.96);
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 3px solid ${C.accent};
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }

  @media (max-width: ${MOBILE_BREAKPOINT}) {
    right: 1rem;
    bottom: 1rem;
    width: 54px;
    height: 54px;
  }
`;

const LogoImg = styled.img`
  display: block;
  width: 46px;
  height: 46px;
  border: none;
  border-radius: 50%;
  object-fit: cover;

  @media (max-width: ${MOBILE_BREAKPOINT}) {
    width: 40px;
    height: 40px;
  }
`;

const CloseIcon = styled.span`
  display: block;
  font-size: 2rem;
  font-weight: 400;
  line-height: 1;
`;

const Badge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;

  min-width: 20px;
  height: 20px;
  padding: 0 4px;

  display: grid;
  place-items: center;

  border: 2px solid ${C.light};
  border-radius: 999px;

  background: ${C.accent};
  color: #fff;

  font-size: 0.65rem;
  font-weight: 800;
`;

// Main chat panel.
const Panel = styled.div`
  position: fixed;
  right: 2rem;
  bottom: 6.9rem;
  z-index: 9998;

  display: flex;
  flex-direction: column;

  width: min(${CHAT_WIDTH}, calc(100vw - 2rem));
  height: min(${CHAT_HEIGHT}, calc(100dvh - 9rem));
  min-height: 360px;

  overflow: hidden;

  background: ${C.light};
  border: 1px solid ${C.border};
  border-radius: 22px;

  box-shadow:
    0 20px 60px rgba(55, 15, 15, 0.16),
    0 4px 14px rgba(55, 15, 15, 0.06);

  animation: ${slideUp} 0.28s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }

  @media (max-width: ${MOBILE_BREAKPOINT}) {
    right: 0;
    bottom: 0;

    width: 100%;
    width: 100vw;
    height: min(82dvh, 720px);
    min-height: 340px;

    border-radius: 22px 22px 0 0;
    border-bottom: none;
    border-left: none;
    border-right: none;
  }

  @media (max-width: 380px) {
    height: 85dvh;
  }
`;

// Header.
const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  padding: 1rem 1.15rem;
  flex-shrink: 0;

  background: linear-gradient(135deg, ${C.primary}, ${C.primary2});
  color: #fff;
`;

const HeaderLogo = styled.img`
  width: 43px;
  height: 43px;
  flex-shrink: 0;

  object-fit: cover;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.4);
`;

const HeaderInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const HeaderName = styled.div`
  color: #fff;
  font-size: 0.96rem;
  font-weight: 750;
  letter-spacing: 0.01em;
`;

const HeaderStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;

  margin-top: 4px;

  color: rgba(255, 255, 255, 0.83);
  font-size: 0.72rem;
`;

const OnlineDot = styled.span`
  width: 7px;
  height: 7px;
  flex-shrink: 0;

  border-radius: 50%;
  background: #a8e6a1;
  box-shadow: 0 0 7px rgba(168, 230, 161, 0.5);
`;

const CloseBtn = styled.button`
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  flex-shrink: 0;
  padding: 0;

  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;

  background: rgba(255, 255, 255, 0.12);
  color: #fff;

  font-size: 1.5rem;
  line-height: 1;

  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.24);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
`;

// Messages area.
const Messages = styled.div`
  flex: 1;
  min-height: 0;

  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  padding: 1.1rem;

  overflow-y: auto;
  overscroll-behavior: contain;

  background: ${C.light};

  scrollbar-width: thin;
  scrollbar-color: rgba(139, 30, 30, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(139, 30, 30, 0.2);
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  @media (max-width: ${MOBILE_BREAKPOINT}) {
    padding: 1rem 0.85rem;
  }
`;

const BubbleRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;

  flex-direction: ${(p) => (p.user ? "row-reverse" : "row")};
  animation: ${fadeIn} 0.25s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const BubbleWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${(p) => (p.user ? "flex-end" : "flex-start")};

  max-width: 82%;
  min-width: 0;
`;

const BotAvatar = styled.img`
  width: 30px;
  height: 30px;
  flex-shrink: 0;

  object-fit: cover;
  border-radius: 50%;
  border: 1px solid ${C.border};
`;

const Bubble = styled.div`
  padding: 0.72rem 0.95rem;

  background: ${(p) =>
    p.user
      ? `linear-gradient(135deg, ${C.primary}, ${C.primary2})`
      : "rgba(255,255,255,0.96)"};

  color: ${(p) => (p.user ? "#fff" : C.text)};

  border: ${(p) => (p.user ? "none" : `1px solid ${C.border}`)};

  border-radius: ${(p) =>
    p.user ? "17px 17px 4px 17px" : "17px 17px 17px 4px"};

  box-shadow: ${(p) =>
    p.user
      ? "0 3px 10px rgba(139,30,30,0.12)"
      : "0 2px 9px rgba(55,15,15,0.045)"};

  font-size: 0.86rem;
  line-height: 1.65;
  overflow-wrap: anywhere;
`;

const NavBtn = styled.button`
  display: inline-block;

  margin-top: 0.55rem;
  padding: 0.35rem 0.8rem;

  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;

  background: rgba(255, 255, 255, 0.16);
  color: inherit;

  font-size: 0.77rem;
  font-weight: 650;

  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.28);
  }
`;

// Typing indicator.
const TypingBubble = styled.div`
  padding: 0.75rem 1rem;

  border: 1px solid ${C.border};
  border-radius: 16px 16px 16px 4px;

  background: #fff;
  box-shadow: 0 2px 9px rgba(55, 15, 15, 0.045);
`;

const TypingDots = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;

  border-radius: 50%;
  background: ${C.accent};

  animation: ${bounce} 1.2s ease infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  &:nth-child(2) {
    animation-delay: 0.2s;
  }

  &:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

// Suggested action chips.
const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;

  padding: 0.7rem 0.9rem;

  border-top: 1px solid ${C.border};
  background: rgba(255, 255, 255, 0.48);

  flex-shrink: 0;
`;

const Chip = styled.button`
  padding: 0.36rem 0.72rem;

  border: 1px solid rgba(139, 30, 30, 0.15);
  border-radius: 999px;

  background: rgba(139, 30, 30, 0.055);
  color: ${C.primary};

  font-size: 0.72rem;
  font-weight: 650;

  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    border-color: ${C.primary};
    background: ${C.primary};
    color: #fff;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${C.accent};
    outline-offset: 2px;
  }
`;

// Retry state.
const RetryBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;

  padding: 0.65rem 0.95rem;

  border-top: 1px solid ${C.border};
  background: rgba(255, 255, 255, 0.65);
  flex-shrink: 0;
`;

const RetryText = styled.span`
  color: ${C.muted};
  font-size: 0.74rem;
`;

const RetryBtn = styled.button`
  padding: 0.35rem 0.8rem;

  border: 1px solid rgba(139, 30, 30, 0.22);
  border-radius: 999px;

  background: transparent;
  color: ${C.primary};

  font-size: 0.75rem;
  font-weight: 700;

  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${C.primary};
    color: #fff;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

// Input area.
const InputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;

  padding: 0.8rem 0.95rem;

  border-top: 1px solid ${C.border};
  background: ${C.light};

  flex-shrink: 0;

  @media (max-width: ${MOBILE_BREAKPOINT}) {
    padding-bottom: max(0.8rem, env(safe-area-inset-bottom));
  }
`;

const ChatInput = styled.input`
  flex: 1;
  min-width: 0;
  height: 43px;

  padding: 0 0.9rem;

  border: 1px solid rgba(139, 30, 30, 0.17);
  border-radius: 12px;

  background: #fff;
  color: ${C.text};

  font-family: inherit;
  font-size: 0.86rem;

  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: #ad8b80;
  }

  &:focus {
    border-color: ${C.primary};
    box-shadow: 0 0 0 3px rgba(139, 30, 30, 0.08);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SendBtn = styled.button`
  display: grid;
  place-items: center;

  width: 43px;
  height: 43px;
  flex-shrink: 0;

  padding: 0;
  border: none;
  border-radius: 12px;

  background: linear-gradient(135deg, ${C.primary}, ${C.primary2});
  color: #fff;

  font-size: 1.1rem;

  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 13px ${C.primaryGlow};
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${C.accent};
    outline-offset: 3px;
  }
`;
