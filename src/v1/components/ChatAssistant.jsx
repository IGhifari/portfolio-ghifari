import { useLanguage } from '../../context/LanguageContext';
import { useChatAssistant } from './chat-assistant/useChatAssistant';
import ChatLauncherButton from './chat-assistant/ChatLauncherButton';
import ChatPanelHeader from './chat-assistant/ChatPanelHeader';
import ChatWelcomeSuggestions from './chat-assistant/ChatWelcomeSuggestions';
import ChatMessageList from './chat-assistant/ChatMessageList';
import ChatInputForm from './chat-assistant/ChatInputForm';

const ChatAssistant = () => {
  const { language, t } = useLanguage();
  const {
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
  } = useChatAssistant({ language, t });

  const suggestions = t('chatbot.suggestions', []);
  const safeSuggestions = Array.isArray(suggestions) ? suggestions : [];

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[45] select-none">
      {/* Floating Trigger Button (Shown when closed) */}
      {!isOpen && (
        <ChatLauncherButton
          launcherBtnRef={launcherBtnRef}
          isOpen={isOpen}
          onOpen={() => setIsOpen(true)}
          t={t}
        />
      )}

      {/* Chat Assistant Panel */}
      {isOpen && (
        <section
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('chatbot.title')}
          className="w-[calc(100vw-2rem)] sm:w-[420px] md:w-[440px] h-[min(600px,calc(100vh-6rem))] flex flex-col rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow-hover)] animate-fadeIn select-text"
        >
          {/* Top Header Frame (Linear / Antigravity Window) */}
          <ChatPanelHeader
            hasMessages={messages.length > 0}
            onClearChat={handleClearChat}
            closeBtnRef={closeBtnRef}
            onClose={() => setIsOpen(false)}
            t={t}
          />

          {/* Messages Viewport */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {/* Welcome Card & Quick Starter Suggestions */}
            {messages.length === 0 && (
              <ChatWelcomeSuggestions
                safeSuggestions={safeSuggestions}
                isLoading={isLoading}
                onSelectSuggestion={(question) => sendMessage(question)}
                t={t}
              />
            )}

            {/* Conversation Messages */}
            <ChatMessageList
              messages={messages}
              isLoading={isLoading}
              language={language}
              onRetry={sendMessage}
              onNavigateToSection={handleNavigateToSection}
              messagesEndRef={messagesEndRef}
              t={t}
            />
          </div>

          {/* Input Form Footer */}
          <ChatInputForm
            input={input}
            setInput={setInput}
            isLoading={isLoading}
            inputRef={inputRef}
            onSubmit={handleFormSubmit}
            t={t}
          />
        </section>
      )}
    </div>
  );
};

export default ChatAssistant;
