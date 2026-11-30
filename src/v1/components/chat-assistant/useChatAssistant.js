import { useState, useRef, useEffect, useCallback } from 'react';
import { useFocusTrap } from '../../../hooks/useFocusTrap';
import {
  MAX_INPUT_CHARS,
  buildPriorHistory,
  navigateToPortfolioSection,
} from './chatAssistantHelpers';

export const useChatAssistant = ({ language, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const launcherBtnRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen, scrollToBottom]);

  // Trap focus inside chat panel, manage initial focus, Escape key, and restore focus on close
  useFocusTrap({
    isOpen,
    containerRef: panelRef,
    initialFocusRef: typeof window !== 'undefined' && window.innerWidth >= 640 ? inputRef : closeBtnRef,
    triggerRef: launcherBtnRef,
    fallbackSelector: '#chatbot-launcher-btn',
    onClose: () => setIsOpen(false),
  });

  // Cleanup any in-flight request on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleNavigateToSection = (sectionId) => {
    navigateToPortfolioSection(sectionId, () => setIsOpen(false));
  };

  const sendMessage = async (rawText, { isRetry = false } = {}) => {
    const trimmed = String(rawText || '').trim();
    if (!trimmed || isLoading) return;

    const cleanQuery = trimmed.slice(0, MAX_INPUT_CHARS);
    const priorHistory = buildPriorHistory(messages, isRetry);
    const userMsgId = `user-${Date.now()}`;

    setMessages((prev) => {
      const base = isRetry ? prev.filter((m) => !m.isError) : prev;
      if (isRetry) {
        return base;
      }
      return [
        ...base,
        {
          id: userMsgId,
          role: 'user',
          content: cleanQuery,
        },
      ];
    });

    if (!isRetry) {
      setInput('');
    }
    setIsLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: cleanQuery,
          lang: language,
          history: priorHistory,
        }),
        signal: controller.signal,
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        const errMessage =
          data?.error?.message || t('chatbot.networkError');
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: errMessage,
            sources: [],
            isError: true,
            retryQuery: cleanQuery,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          content: data.answer,
          sources: Array.isArray(data.sources) ? data.sources : [],
          meta: data.meta || {},
          isError: false,
        },
      ]);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: t('chatbot.networkError'),
          sources: [],
          isError: true,
          retryQuery: cleanQuery,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearChat = () => {
    abortControllerRef.current?.abort();
    setIsLoading(false);
    setMessages([]);
    setInput('');
  };

  return {
    isOpen,
    setIsOpen,
    messages,
    input,
    setInput,
    isLoading,
    messagesEndRef,
    inputRef,
    panelRef,
    closeBtnRef,
    launcherBtnRef,
    handleNavigateToSection,
    sendMessage,
    handleFormSubmit,
    handleClearChat,
  };
};
